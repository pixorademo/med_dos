import { Children, isValidElement, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

interface FieldBase {
  id: string;
  label: string;
  error?: string;
}

const control =
  "min-h-13 w-full rounded-field border border-field bg-white px-4 py-2.5 text-base text-navy aria-[invalid=true]:border-2 aria-[invalid=true]:border-danger";

const describe = (id: string, error?: string) => ({
  id,
  "aria-invalid": !!error,
  "aria-describedby": error ? `${id}-error` : undefined,
});

function Field({ id, label, error, children }: FieldBase & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[0.9375rem] font-semibold leading-[1.4] text-navy rtl:leading-[1.5]">{label}</label>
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

export function TextAreaField({ id, label, error, ...rest }: FieldBase & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Field id={id} label={label} error={error}>
      <textarea rows={5} className={`${control} resize-y`} {...describe(id, error)} {...rest} />
    </Field>
  );
}

/**
 * A native select can show only one line, which cuts off long topics on narrow screens. The selected
 * option's text is drawn in a layer over the select, where it can wrap, and the select grows to fit it.
 * The select stays the real control; only its own text is transparent.
 */
export function SelectField({ id, label, error, children, ...rest }: FieldBase & SelectHTMLAttributes<HTMLSelectElement>) {
  const selected = Children.toArray(children).find((c) => isValidElement<{ value?: unknown }>(c) && c.props.value === rest.value);
  const text = isValidElement<{ children?: ReactNode }>(selected) ? selected.props.children : null;
  return (
    <Field id={id} label={label} error={error}>
      <div className="relative grid">
        <select className={`${control} col-start-1 row-start-1 appearance-none pe-12 text-transparent [&>option]:text-navy`} {...describe(id, error)} {...rest}>{children}</select>
        <span aria-hidden="true" className="pointer-events-none col-start-1 row-start-1 self-center border border-transparent px-4 py-2.5 pe-12 text-base text-navy">{text}</span>
        <svg viewBox="0 0 12 8" aria-hidden="true" className="pointer-events-none absolute end-5 top-1/2 h-2 w-3 -translate-y-1/2 fill-none stroke-navy stroke-2">
          <path d="M1 1.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Field>
  );
}
