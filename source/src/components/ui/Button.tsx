import { Link, type LinkProps } from "react-router-dom";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary";

interface ButtonStyle {
  variant?: Variant;
  /** Set on navy backgrounds. Teal backgrounds use the default (navy) buttons. */
  onDark?: boolean;
}

const base =
  "inline-flex min-h-13 items-center justify-center rounded-pill border-2 px-7 py-2.5 text-center text-base font-semibold leading-[1.3] rtl:leading-[1.4] transition-[background-color,border-color,color] duration-150 disabled:opacity-60";
const onLight: Record<Variant, string> = {
  primary: "border-navy bg-navy text-white hover:bg-white hover:text-navy",
  secondary: "border-navy text-navy hover:bg-navy hover:text-white",
};
const onNavy: Record<Variant, string> = {
  primary: "border-white bg-white text-navy hover:border-teal-tint hover:bg-teal-tint active:border-tint active:bg-tint",
  secondary: "border-white/60 text-white hover:border-white hover:bg-white/10",
};
const look = ({ variant = "primary", onDark }: ButtonStyle, extra = "") => `${base} ${(onDark ? onNavy : onLight)[variant]} ${extra}`;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle;

export function Button({ variant, onDark, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={look({ variant, onDark }, className)} {...rest} />;
}

export const PrimaryButton = (props: Omit<ButtonProps, "variant">) => <Button {...props} variant="primary" />;

/** A link styled as a button, for calls to action that navigate. */
export function ButtonLink({ variant, onDark, className, ...rest }: LinkProps & ButtonStyle) {
  return <Link className={look({ variant, onDark }, className)} {...rest} />;
}

/** A secondary call to action: the outline pill (navy border and text), for light backgrounds. */
export function TextLink(props: LinkProps) {
  return <ButtonLink variant="secondary" {...props} />;
}
