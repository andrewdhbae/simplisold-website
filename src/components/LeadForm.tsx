"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ContactActions } from "@/components/ContactActions";
import {
  formatPhoneDisplay,
  getContactPhone,
  getPhoneHref,
  getSmsHref,
} from "@/config/site";
import { formatUsPhone } from "@/lib/lead";

type LeadFormProps = {
  marketSlug?: string;
};

type Step = 1 | 2 | 3 | "done";
type QuestionKey = "timeline" | "condition" | "reason";

const fieldClass =
  "min-h-12 w-full rounded-2xl border border-line bg-white px-4 py-2.5 text-base text-navy outline-none ring-trust/30 placeholder:text-slate-muted focus:border-trust focus:bg-white focus:ring-4 [color-scheme:light]";

const questions: Array<{
  key: QuestionKey;
  prompt: string;
  options: Array<{ value: string; label: string }>;
}> = [
  {
    key: "timeline",
    prompt: "Timeline",
    options: [
      { value: "asap", label: "ASAP" },
      { value: "1-3-months", label: "1–3 months" },
      { value: "3-6-months", label: "3–6 months" },
      { value: "just-curious", label: "Just curious" },
    ],
  },
  {
    key: "condition",
    prompt: "Condition",
    options: [
      { value: "good", label: "Good" },
      { value: "needs-some-work", label: "Needs some work" },
      { value: "needs-major-work", label: "Needs major work" },
    ],
  },
  {
    key: "reason",
    prompt: "Reason",
    options: [
      { value: "inherited", label: "Inherited" },
      { value: "tired-landlord", label: "Tired landlord" },
      { value: "relocating", label: "Relocating" },
      { value: "behind-on-payments", label: "Behind on payments" },
      { value: "other", label: "Other" },
    ],
  },
];

function readUtms() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const utms: Record<string, string> = {};
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ]) {
    const value = params.get(key)?.trim();
    if (value) utms[key] = value.slice(0, 120);
  }
  return utms;
}

export function LeadForm({ marketSlug }: LeadFormProps) {
  const formId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<Step>(1);
  const [address, setAddress] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<QuestionKey, string>>>({});
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const suggestTimer = useRef<number | null>(null);

  useEffect(() => {
    if (step === 1) return;
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  useEffect(() => {
    return () => {
      if (suggestTimer.current) window.clearTimeout(suggestTimer.current);
    };
  }, []);

  function queueSuggestions(value: string) {
    if (suggestTimer.current) window.clearTimeout(suggestTimer.current);
    if (value.trim().length < 8) {
      setSuggestions([]);
      setActiveSuggestion(-1);
      return;
    }
    suggestTimer.current = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/address-suggest?q=${encodeURIComponent(value.trim())}`,
        );
        const payload = (await response.json().catch(() => null)) as
          | { suggestions?: string[] }
          | null;
        setSuggestions(payload?.suggestions ?? []);
        setActiveSuggestion(-1);
      } catch {
        setSuggestions([]);
      }
    }, 350);
  }

  function goToStep2(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (address.trim().length < 8) {
      setError("Enter the full property address, including city.");
      return;
    }
    setSuggestions([]);
    setStep(2);
  }

  async function submitLead(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError("Enter your full name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Enter a valid 10-digit US phone number.");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address, or leave it blank.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          address: address.trim(),
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          source: window.location.pathname || "/",
          timestamp: new Date().toISOString(),
          market: marketSlug,
          smsConsent,
          companyWebsite,
          ...readUtms(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; leadId?: string }
        | null;

      if (!response.ok || !payload?.ok || !payload.leadId) {
        setError(
          payload?.error ||
            "We could not submit your request. Please try again in a moment.",
        );
        return;
      }

      setLeadId(payload.leadId);
      setStep(3);
    } catch {
      setError(
        "We could not reach the server. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function sendFollowUp(nextAnswers: Partial<Record<QuestionKey, string>>) {
    if (!leadId) return;
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId,
          source: window.location.pathname || "/",
          timestamp: new Date().toISOString(),
          ...nextAnswers,
        }),
      });
    } catch {
      // Partial answers are best-effort; the lead is already captured.
    }
  }

  async function chooseAnswer(value: string) {
    const question = questions[questionIndex];
    const nextAnswers = { ...answers, [question.key]: value };
    setAnswers(nextAnswers);
    void sendFollowUp(nextAnswers);
    if (questionIndex >= questions.length - 1) {
      setStep("done");
      return;
    }
    setQuestionIndex((index) => index + 1);
  }

  async function skipQuestions() {
    if (Object.keys(answers).length > 0) {
      void sendFollowUp(answers);
    }
    setStep("done");
  }

  const currentQuestion = questions[questionIndex];

  return (
    <div
      ref={panelRef}
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-white/50 bg-white p-4 pb-4 shadow-[0_24px_60px_rgba(30,64,175,0.18)] sm:p-5"
    >
      <div className={`relative ${step === 1 ? "md:min-h-[22rem]" : "min-h-[22rem]"}`}>
        {step === 1 ? (
          <form onSubmit={goToStep2} className="lead-step space-y-3 [color-scheme:light]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-trust">
              Get a cash offer
            </p>
            <h2 className="font-display text-xl text-navy">
              What&apos;s the property address?
            </h2>
            <div className="relative">
              <label htmlFor={`${formId}-address`} className="sr-only">
                What&apos;s the property address?
              </label>
              <input
                id={`${formId}-address`}
                name="address"
                autoComplete="street-address"
                value={address}
                onChange={(event) => {
                  setAddress(event.target.value);
                  queueSuggestions(event.target.value);
                }}
                onKeyDown={(event) => {
                  if (!suggestions.length) return;
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setActiveSuggestion((index) =>
                      index < suggestions.length - 1 ? index + 1 : 0,
                    );
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setActiveSuggestion((index) =>
                      index > 0 ? index - 1 : suggestions.length - 1,
                    );
                  } else if (event.key === "Enter" && activeSuggestion >= 0) {
                    event.preventDefault();
                    setAddress(suggestions[activeSuggestion]);
                    setSuggestions([]);
                  } else if (event.key === "Escape") {
                    setSuggestions([]);
                  }
                }}
                placeholder="Street address, city"
                className={fieldClass}
                role="combobox"
                aria-expanded={suggestions.length > 0}
                aria-controls={`${formId}-address-list`}
                aria-autocomplete="list"
                required
              />
              {suggestions.length > 0 ? (
                <ul
                  id={`${formId}-address-list`}
                  role="listbox"
                  className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-2xl border border-line bg-white py-1 shadow-blue"
                >
                  {suggestions.map((suggestion, index) => (
                    <li key={suggestion} role="option" aria-selected={index === activeSuggestion}>
                      <button
                        type="button"
                        className={`flex min-h-11 w-full items-center px-4 text-left text-sm ${
                          index === activeSuggestion
                            ? "bg-ice text-navy"
                            : "text-slate hover:bg-ice"
                        }`}
                        onClick={() => {
                          setAddress(suggestion);
                          setSuggestions([]);
                        }}
                      >
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            {error ? (
              <p className="rounded-2xl border border-line bg-ice px-3 py-2 text-sm font-medium text-navy" role="alert">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-trust px-5 py-3 text-base font-semibold text-white transition hover:bg-trust-bright"
            >
              Get My Free Offer
            </button>
            <p className="text-center text-xs leading-5 text-slate-muted">
              No obligation. We&apos;ll never share your info.
            </p>
            <p className="text-center text-xs leading-5 text-slate md:hidden">
              Prefer to talk?{" "}
              <a
                href={getPhoneHref(getContactPhone())}
                className="text-trust underline decoration-trust/40 underline-offset-2"
              >
                Call
              </a>{" "}
              or{" "}
              <a
                href={getSmsHref(getContactPhone())}
                className="text-trust underline decoration-trust/40 underline-offset-2"
              >
                text
              </a>{" "}
              <a
                href={getPhoneHref(getContactPhone())}
                className="text-trust underline decoration-trust/40 underline-offset-2"
              >
                {formatPhoneDisplay(getContactPhone())}
              </a>
            </p>
            <div className="hidden md:block">
              <ContactActions variant="form" />
            </div>
          </form>
        ) : null}

        {step === 2 ? (
          <form onSubmit={submitLead} className="lead-step space-y-3 [color-scheme:light]">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-trust"
                onClick={() => {
                  setError(null);
                  setStep(1);
                }}
              >
                Back
              </button>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate">
                Step 2 of 2
              </p>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-ice" aria-hidden="true">
              <div className="h-full w-full rounded-full bg-trust" />
            </div>
            <h2 className="font-display text-xl text-navy">
              Where should we send your offer?
            </h2>
            <div>
              <label htmlFor={`${formId}-name`} className="mb-1 block text-sm font-semibold text-navy">
                Full name
              </label>
              <input
                id={`${formId}-name`}
                autoComplete="name"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                className={fieldClass}
                required
              />
            </div>
            <div>
              <label htmlFor={`${formId}-phone`} className="mb-1 block text-sm font-semibold text-navy">
                Phone
              </label>
              <input
                id={`${formId}-phone`}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(formatUsPhone(event.target.value))}
                placeholder="(555) 555-5555"
                className={fieldClass}
                required
              />
            </div>
            <div>
              <label htmlFor={`${formId}-email`} className="mb-1 block text-sm font-semibold text-navy">
                Email
              </label>
              <input
                id={`${formId}-email`}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={fieldClass}
              />
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor={`${formId}-company`}>Company website</label>
              <input
                id={`${formId}-company`}
                name="companyWebsite"
                tabIndex={-1}
                autoComplete="off"
                value={companyWebsite}
                onChange={(event) => setCompanyWebsite(event.target.value)}
                className="bg-white text-navy [color-scheme:light]"
              />
            </div>
            <label className="flex min-h-11 items-start gap-3 rounded-2xl border border-line bg-ice/60 p-3 text-xs leading-5 text-slate">
              <input
                type="checkbox"
                checked={smsConsent}
                onChange={(event) => setSmsConsent(event.target.checked)}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-line bg-white text-trust accent-trust [color-scheme:light]"
              />
              <span>
                I agree to receive text messages from SimpliSold about my cash
                offer inquiry. Msg frequency varies. Msg & data rates may apply.
                Reply STOP to opt out. Consent is not a condition of purchase. See
                our{" "}
                <Link href="/privacy" className="font-semibold text-trust underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {error ? (
              <p className="rounded-2xl border border-line bg-ice px-3 py-2 text-sm font-medium text-navy" role="alert">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-12 w-full items-center justify-center rounded-full bg-trust px-5 py-3 text-base font-semibold text-white transition hover:bg-trust-bright disabled:cursor-not-allowed disabled:opacity-70"
            >
              Get My Free Offer
            </button>
            <p className="text-center text-xs leading-5 text-slate-muted">
              No obligation. We&apos;ll never share your info.
            </p>
          </form>
        ) : null}

        {step === 3 && currentQuestion ? (
          <div className="lead-step space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-trust">
                Request received
              </p>
              <button
                type="button"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-trust"
                onClick={() => void skipQuestions()}
              >
                Skip
              </button>
            </div>
            <h2 className="font-display text-xl text-navy">
              Thanks! Help us prepare a more accurate offer
            </h2>
            <p className="text-sm font-semibold text-navy">{currentQuestion.prompt}</p>
            <div className="grid gap-2">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className="flex min-h-12 items-center justify-center rounded-2xl border border-line bg-white px-4 text-sm font-semibold text-navy transition hover:border-trust hover:bg-ice"
                  onClick={() => void chooseAnswer(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {step === "done" ? (
          <div className="lead-step space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-trust">
              Request received
            </p>
            <h2 className="font-display text-2xl text-navy">
              You&apos;re all set. We&apos;ll reach out shortly.
            </h2>
            <p className="text-sm leading-6 text-slate">
              We have the property address and will follow up with a fair,
              no-obligation cash offer.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
