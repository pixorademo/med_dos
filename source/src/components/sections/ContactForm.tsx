import { useEffect, useRef, useState, type FormEvent } from "react";
import { PrimaryButton } from "@/components/ui/Button";
import { RadioCards, TextAreaField, TextField } from "@/components/ui/FormFields";
import { topics, useInquiryDraft, type Inquiry } from "@/hooks/useInquiryDraft";
import { useLanguage } from "@/hooks/useLanguage";

type Status = "idle" | "sending" | "sent" | "failed" | "unavailable";
type ErrorKey = "topicRequired" | "nameRequired" | "emailRequired" | "emailInvalid" | "messageRequired";
type Errors = Partial<Record<keyof Inquiry, ErrorKey>>;

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
/** Give up on a silent server after this long, so the visitor is not left on "Sending…". */
const TIMEOUT_MS = 20_000;

const statusLook: Record<Exclude<Status, "idle" | "sending">, string> = {
  sent: "border-success bg-success-bg text-success",
  failed: "border-danger bg-danger-bg text-danger",
  unavailable: "border-warning bg-warning-bg text-warning",
};

function validate(v: Inquiry): Errors {
  const errors: Errors = {};
  if (!v.topic) errors.topic = "topicRequired";
  if (!v.name.trim()) errors.name = "nameRequired";
  if (!v.email.trim()) errors.email = "emailRequired";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = "emailInvalid";
  if (!v.message.trim()) errors.message = "messageRequired";
  return errors;
}

/** The inquiry form on the contact page, on a white card. */
export function ContactForm() {
  const { t, lang } = useLanguage();
  const f = t.form;
  const { inquiry } = t.partnerships;
  const form = useRef<HTMLFormElement>(null);
  const { draft, setDraft, ready, clear } = useInquiryDraft(form);
  const result = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState(0);

  // After a rejected submit, take the visitor to the first field that needs fixing.
  useEffect(() => {
    if (!attempt) return;
    const first = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    (first?.querySelector<HTMLElement>("input") ?? first)?.focus();
  }, [attempt]);

  // The result appears under the button, which may be at the bottom edge of the screen.
  useEffect(() => {
    if (status !== "idle" && status !== "sending") result.current?.scrollIntoView({ block: "nearest" });
  }, [status]);

  const bind = (name: keyof Inquiry) => ({
    id: `inquiry-${name}`,
    name,
    label: f[name],
    value: draft[name],
    error: errors[name] && f[errors[name]],
    onChange: (e: { target: { value: string } }) => {
      setDraft((d) => ({ ...d, [name]: e.target.value }));
      setErrors((x) => ({ ...x, [name]: undefined }));
      if (status !== "sending") setStatus("idle");
    },
  });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(draft);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus("idle");
      setAttempt((n) => n + 1);
      return;
    }
    if (!ENDPOINT) return setStatus("unavailable");
    setStatus("sending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, lang }),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(String(res.status));
      clear();
      setStatus("sent");
    } catch {
      setStatus("failed");
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <form id="inquiry-form" ref={form} method="post" onSubmit={onSubmit} noValidate className="grid gap-6 rounded-card border border-line bg-white p-5 sm:p-8 lg:p-10">
      <RadioCards
        name="topic"
        legend={f.topic}
        value={draft.topic}
        error={errors.topic && f[errors.topic]}
        options={topics.map((k) => ({ value: k, label: f.topics[k] }))}
        onChange={bind("topic").onChange}
      />
      <div className="grid items-start gap-6 sm:grid-cols-2">
        <TextField {...bind("name")} autoComplete="name" required />
        <TextField {...bind("company")} autoComplete="organization" />
      </div>
      <TextField {...bind("email")} type="email" autoComplete="email" required dir="ltr" className={lang === "ar" ? "text-right" : "text-left"} />
      <TextAreaField
        {...bind("message")}
        required
        hint={draft.topic === "partnership" && (
          <>
            <p className="font-semibold text-navy">{inquiry.listTitle}</p>
            <ul className="mt-1 list-disc ps-5 marker:text-teal-text">
              {inquiry.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </>
        )}
      />
      <div className="border-t border-line pt-6">
        <PrimaryButton type="submit" disabled={!ready || status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? f.sending : f.submit}
        </PrimaryButton>
        <noscript><p className="mt-4 font-semibold text-navy">{f.noScript}</p></noscript>
        <div ref={result} role="status" className="scroll-mb-8">
          {status !== "idle" && status !== "sending" && (
            <p className={`mt-6 rounded-field border-s-4 px-4 py-3 font-semibold ${statusLook[status]}`}>{f[status]}</p>
          )}
        </div>
      </div>
    </form>
  );
}
