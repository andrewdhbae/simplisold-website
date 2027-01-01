import { NextResponse } from "next/server";
import { isAllowedWebhookUrl, validateLeadPayload } from "@/lib/lead";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 20;
const hits = new Map<string, number[]>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

async function forwardLead(payload: Record<string, unknown>) {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.info("Lead received (LEAD_WEBHOOK_URL is not set):", {
      kind: payload.kind,
      leadId: payload.leadId,
      source: payload.source ?? null,
      timestamp: payload.timestamp,
    });
    return { ok: true as const };
  }

  if (!isAllowedWebhookUrl(webhookUrl)) {
    console.error("LEAD_WEBHOOK_URL is set but is not a valid http(s) URL.");
    return {
      ok: false as const,
      status: 500,
      error:
        "Lead delivery is misconfigured. Please email us and we will follow up.",
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!webhookResponse.ok) {
      console.error(`Lead webhook failed with status ${webhookResponse.status}.`);
      return {
        ok: false as const,
        status: 502,
        error:
          "We received your details but could not deliver them to our inbox. Please try again or email us.",
      };
    }
  } catch (error) {
    console.error("Lead webhook request failed.", error);
    return {
      ok: false as const,
      status: 502,
      error: "We could not deliver your request. Please try again or email us.",
    };
  } finally {
    clearTimeout(timeout);
  }

  return { ok: true as const };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Send the lead as JSON." },
      { status: 415 },
    );
  }

  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "The request body could not be read." },
      { status: 400 },
    );
  }

  const validated = validateLeadPayload(body);
  if (!validated.ok) {
    return NextResponse.json(
      { ok: false, error: validated.error },
      { status: 400 },
    );
  }

  if (validated.honeypot) {
    return NextResponse.json({ ok: true, leadId: "ignored" });
  }

  const leadId =
    validated.data.kind === "lead"
      ? validated.data.leadId || crypto.randomUUID()
      : validated.data.leadId;

  const payload = {
    ...validated.data,
    leadId,
    receivedAt: new Date().toISOString(),
  };

  const delivered = await forwardLead(payload);
  if (!delivered.ok) {
    return NextResponse.json(
      { ok: false, error: delivered.error },
      { status: delivered.status },
    );
  }

  return NextResponse.json({ ok: true, leadId });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Use POST to submit a lead." },
    { status: 405 },
  );
}
