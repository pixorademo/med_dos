import type { ChangeEvent, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

interface FieldBase {
  id: string;
  label: string;
  error?: string;
  /** Advice shown between the label and the field, and read out with it. */
  hint?: ReactNode;
}

const control =
  "min-h-13 w-full rounded-field border border-field bg-white px-4 py-2.5 text-base text-navy focus:border-navy focus:ring-1 focus:ring-navy aria-[invalid=true]:border-danger aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-danger";

const describe = (id: string, error?: string, hint?: ReactNode) => ({
  id,
  "aria-invalid": !!error,
  "aria-describedby": [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined,
});

function Field({ id, label, error, hint, children }: FieldBase & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[0.9375rem] font-semibold leading-[1.4] text-navy rtl:leading-[1.5]">{label}</label>
      {hint && <div id={`${id}-hint`} className="mb-3 rounded-field bg-tint px-4 py-3 text-[0.9375rem] leading-[1.6] text-ink rtl:leading-[1.75]">{hint}</div>}
      {children}
      {error && <p id={`${id}-error`} className="mt-2 text-[0.9375rem] leading-[1.6] text-danger rtl:leading-[1.75]">{error}</p>}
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

export function TextAreaField({ id, label, error, hint, ...rest }: FieldBase & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Field id={id} label={label} error={error} hint={hint}>
      <textarea rows={5} className={`${control} resize-y`} {...describe(id, error, hint)} {...rest} />
    </Field>
  );
}

interface RadioCardsProps {
  name: string;
  legend: string;
  value: string;
  error?: string;
  options: readonly { value: string; label: string }[];
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

/** One choice out of a few, all visible at once. The radios are native, so arrow keys and forced colours work as usual. */
export function RadioCards({ name, legend, value, error, options, onChange }: RadioCardsProps) {
  return (
    <fieldset role="radiogroup" aria-required="true" aria-invalid={!!error} aria-describedby={error ? `inquiry-${name}-error` : undefined} className="min-w-0">
      <legend className="mb-2 text-[0.9375rem] font-semibold leading-[1.4] text-navy rtl:leading-[1.5]">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-13 cursor-pointer items-center gap-3 rounded-field border border-field bg-white px-4 py-2.5 text-base leading-[1.4] text-navy transition-[background-color,border-color] duration-150 hover:bg-tint has-checked:border-navy has-checked:bg-teal-tint has-checked:font-semibold has-checked:ring-1 has-checked:ring-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-navy"
          >
            <input type="radio" name={name} value={o.value} checked={o.value === value} onChange={onChange} className="size-5 shrink-0 accent-navy outline-none" />
            {o.label}
          </label>
        ))}
      </div>
      {error && <p id={`inquiry-${name}-error`} className="mt-2 text-[0.9375rem] leading-[1.6] text-danger rtl:leading-[1.75]">{error}</p>}
    </fieldset>
  );
}
