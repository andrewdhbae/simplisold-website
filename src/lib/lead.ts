export const leadTimelines = [
  "asap",
  "1-3-months",
  "3-6-months",
  "just-curious",
] as const;

export const leadConditions = [
  "good",
  "needs-some-work",
  "needs-major-work",
] as const;

export const leadReasons = [
  "inherited",
  "tired-landlord",
  "relocating",
  "behind-on-payments",
  "other",
] as const;

export type LeadTimeline = (typeof leadTimelines)[number];
export type LeadCondition = (typeof leadConditions)[number];
export type LeadReason = (typeof leadReasons)[number];

export type InitialLeadPayload = {
  kind: "lead";
  address: string;
  fullName: string;
  phone: string;
  email?: string;
  source: string;
  timestamp: string;
  leadId?: string;
  market?: string;
  smsConsent: boolean;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
};

export type FollowUpLeadPayload = {
  kind: "lead_followup";
  leadId: string;
  timeline?: LeadTimeline;
  condition?: LeadCondition;
  reason?: LeadReason;
  source?: string;
  timestamp: string;
};

export type LeadValidationResult =
  | { ok: true; honeypot: boolean; data: InitialLeadPayload | FollowUpLeadPayload }
  | { ok: false; error: string };

const timelineValues = new Set<string>(leadTimelines);
const conditionValues = new Set<string>(leadConditions);
const reasonValues = new Set<string>(leadReasons);
const utmKeys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

function asTrimmedString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) return null;
  return trimmed;
}

function optionalString(value: unknown, max: number): string | undefined {
  return asTrimmedString(value, max) ?? undefined;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function normalizePhone(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) {
    return digits.slice(1);
  }
  if (digits.length === 10) return digits;
  return null;
}

export function formatUsPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function readUtms(input: Record<string, unknown>) {
  const utms: Partial<Record<(typeof utmKeys)[number], string>> = {};
  for (const key of utmKeys) {
    const value = optionalString(input[key], 120);
    if (value) utms[key] = value;
  }
  return utms;
}

function isFollowUp(input: Record<string, unknown>): boolean {
  return (
    typeof input.leadId === "string" &&
    input.leadId.trim().length > 0 &&
    input.address == null &&
    input.fullName == null &&
    input.phone == null
  );
}

export function validateLeadPayload(body: unknown): LeadValidationResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Please submit the form as JSON." };
  }

  const input = body as Record<string, unknown>;
  const honeypotValue =
    typeof input.companyWebsite === "string" ? input.companyWebsite.trim() : "";
  const timestamp =
    optionalString(input.timestamp, 40) ?? new Date().toISOString();

  if (isFollowUp(input)) {
    const leadId = asTrimmedString(input.leadId, 80);
    if (!leadId) {
      return { ok: false, error: "Missing lead id." };
    }

    const timelineRaw = optionalString(input.timeline, 40);
    const conditionRaw = optionalString(input.condition, 40);
    const reasonRaw = optionalString(input.reason, 40);

    if (timelineRaw && !timelineValues.has(timelineRaw)) {
      return { ok: false, error: "Please choose a valid timeline." };
    }
    if (conditionRaw && !conditionValues.has(conditionRaw)) {
      return { ok: false, error: "Please choose a valid condition." };
    }
    if (reasonRaw && !reasonValues.has(reasonRaw)) {
      return { ok: false, error: "Please choose a valid reason." };
    }

    return {
      ok: true,
      honeypot: honeypotValue.length > 0,
      data: {
        kind: "lead_followup",
        leadId,
        timeline: timelineRaw as LeadTimeline | undefined,
        condition: conditionRaw as LeadCondition | undefined,
        reason: reasonRaw as LeadReason | undefined,
        source: optionalString(input.source, 200),
        timestamp,
      },
    };
  }

  const address = asTrimmedString(input.address, 200);
  if (!address || address.length < 8) {
    return { ok: false, error: "Please enter a complete property address." };
  }

  const fullName = asTrimmedString(input.fullName, 120);
  if (!fullName) {
    return { ok: false, error: "Please enter your full name." };
  }

  const phoneRaw = asTrimmedString(input.phone, 30);
  const phone = phoneRaw ? normalizePhone(phoneRaw) : null;
  if (!phone) {
    return { ok: false, error: "Please enter a valid 10-digit phone number." };
  }

  const emailRaw = optionalString(input.email, 120);
  if (emailRaw && !isValidEmail(emailRaw)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const source = asTrimmedString(input.source, 200) ?? "/";

  return {
    ok: true,
    honeypot: honeypotValue.length > 0,
    data: {
      kind: "lead",
      address,
      fullName,
      phone,
      email: emailRaw,
      source,
      timestamp,
      leadId: optionalString(input.leadId, 80),
      market: optionalString(input.market, 80),
      smsConsent: input.smsConsent === true,
      ...readUtms(input),
    },
  };
}

export function isAllowedWebhookUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
