import { Link, type LinkProps } from "react-router-dom";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary";

interface ButtonStyle {
  variant?: Variant;
  /** Set on navy or teal backgrounds. */
  onDark?: boolean;
}

const base =
  "inline-flex min-h-13 items-center justify-center rounded-pill border-2 px-7 py-2.5 text-center font-semibold leading-snug transition-colors disabled:opacity-60";
const onLight: Record<Variant, string> = {
  primary: "border-navy bg-navy text-white hover:bg-white hover:text-navy",
  secondary: "border-navy text-navy hover:bg-navy hover:text-white",
};
const onNavy: Record<Variant, string> = {
  primary: "border-white bg-white text-navy hover:bg-transparent hover:text-white",
  secondary: "border-white/60 text-white hover:border-white hover:bg-white hover:text-navy",
};
const look = ({ variant = "primary", onDark }: ButtonStyle, extra = "") => `${base} ${(onDark ? onNavy : onLight)[variant]} ${extra}`;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle;

export function Button({ variant, onDark, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={look({ variant, onDark }, className)} {...rest} />;
}

export const PrimaryButton = (props: Omit<ButtonProps, "variant">) => <Button {...props} variant="primary" />;
export const SecondaryButton = (props: Omit<ButtonProps, "variant">) => <Button {...props} variant="secondary" />;

/** A link styled as a button, for calls to action that navigate. */
export function ButtonLink({ variant, onDark, className, ...rest }: LinkProps & ButtonStyle) {
  return <Link className={look({ variant, onDark }, className)} {...rest} />;
}

/** Quiet in-text link with the brand teal as its underline. */
export function TextLink({ className = "", ...rest }: LinkProps) {
  return (
    <Link
      className={`inline-flex min-h-11 items-center font-semibold text-navy underline decoration-teal decoration-2 underline-offset-8 hover:decoration-4 ${className}`}
      {...rest}
    />
  );
}
