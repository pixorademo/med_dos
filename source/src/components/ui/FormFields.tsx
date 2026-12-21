import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

interface FieldBase {
  id: string;
  label: string;
  error?: string;
}

const control =
  "min-h-13 w-full rounded-field border border-muted bg-white px-4 py-2.5 text-base text-navy aria-[invalid=true]:border-2 aria-[invalid=true]:border-danger";

const describe = (id: string, error?: string) => ({
  id,
  "aria-invalid": !!error,
  "aria-describedby": error ? `${id}-error` : undefined,
});

function Field({ id, label, error, children }: FieldBase & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-navy">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[0.9375rem] text-danger">{error}</p>}
    </div>
  );
}

/** Extra classes are added to the shared control styles, not swapped for them. */
export function TextField({ id, label, error, className = "", ...rest }: FieldBase & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Field id={id} label={label} error={error}>
      <input className={`${control} ${className}`} {...describe(id, error)} {...rest} />
    </Field>
  );
}

export function TextAreaField({ id, label, error, ...rest }: FieldBase & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Field id={id} label={label} error={error}>
      <textarea rows={5} className={`${control} resize-y`} {...describe(id, error)} {...rest} />
    </Field>
  );
}

export function SelectField({ id, label, error, children, ...rest }: FieldBase & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Field id={id} label={label} error={error}>
      <div className="relative">
        <select className={`${control} appearance-none pe-12`} {...describe(id, error)} {...rest}>{children}</select>
        <svg viewBox="0 0 12 8" aria-hidden="true" className="pointer-events-none absolute end-5 top-1/2 h-2 w-3 -translate-y-1/2 fill-none stroke-navy stroke-2">
          <path d="M1 1.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Field>
  );
}
