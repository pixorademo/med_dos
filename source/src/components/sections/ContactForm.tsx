import { useEffect, useRef, useState, type FormEvent } from "react";
import { PrimaryButton } from "@/components/ui/Button";
import { SelectField, TextAreaField, TextField } from "@/components/ui/FormFields";
import { topics, useInquiryDraft, type Inquiry } from "@/hooks/useInquiryDraft";
import { useLanguage } from "@/hooks/useLanguage";

type Status = "idle" | "sending" | "sent" | "failed" | "unavailable";
type ErrorKey = "nameRequired" | "emailRequired" | "emailInvalid" | "messageRequired";
type Errors = Partial<Record<keyof Inquiry, ErrorKey>>;

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;

function validate(v: Inquiry): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = "nameRequired";
  if (!v.email.trim()) errors.email = "emailRequired";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = "emailInvalid";
  if (!v.message.trim()) errors.message = "messageRequired";
  return errors;
}

/** `variant="card"` is the homepage form; the contact page keeps the default panel. */
export function ContactForm({ variant = "panel" }: { variant?: "panel" | "card" }) {
  const card = variant === "card";
  const { t, lang } = useLanguage();
  const f = t.form;
  const form = useRef<HTMLFormElement>(null);
  const { draft, setDraft, clear } = useInquiryDraft();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState(0);

  // After a rejected submit, take the visitor to the first field that needs fixing.
  useEffect(() => {
    if (attempt) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [attempt]);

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
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...draft, lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      clear();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const feedback = status === "idle" || status === "sending" ? null : f[status];
  return (
    <form id="inquiry-form" ref={form} onSubmit={onSubmit} noValidate className={card ? "grid gap-6 rounded-card border border-line bg-white p-5 sm:p-8 lg:p-10" : "grid gap-5 rounded-panel bg-white p-5 sm:p-9"}>
      <SelectField {...bind("topic")}>
        {topics.map((k) => <option key={k} value={k}>{f.topics[k]}</option>)}
      </SelectField>
      <div className={`grid items-start sm:grid-cols-2 ${card ? "gap-6" : "gap-5"}`}>
        <TextField {...bind("name")} autoComplete="name" required />
        <TextField {...bind("company")} autoComplete="organization" />
      </div>
      <TextField {...bind("email")} type="email" autoComplete="email" required dir="ltr" className={lang === "ar" ? "text-right" : "text-left"} />
      <TextAreaField {...bind("message")} required />
      <div className={card ? "border-t border-line pt-6" : "contents"}>
        <PrimaryButton type="submit" disabled={status === "sending"} className={card ? "w-full sm:w-auto" : "sm:justify-self-start"}>
          {status === "sending" ? f.sending : f.submit}
        </PrimaryButton>
      </div>
      <div role="status">
        {feedback && (
          <p className={`rounded-field border-2 px-4 py-3 font-semibold text-navy ${status === "sent" ? "border-teal" : "border-danger"}`}>{feedback}</p>
        )}
      </div>
    </form>
  );
}
