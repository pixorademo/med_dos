import { Link, type LinkProps } from "react-router-dom";
import type { ButtonHTMLAttributes } from "react";
import { ArrowIcon } from "./ArrowIcon";

type Variant = "primary" | "secondary";

interface ButtonStyle {
  variant?: Variant;
  /** Set on navy backgrounds. Teal backgrounds use the default (navy) buttons. */
  onDark?: boolean;
}

// Colour is not transitioned: the focus outline follows it and would flash the wrong colour (design-system.md 4.3).
const base =
  "inline-flex min-h-13 items-center justify-center gap-3 rounded-pill border-2 px-7 py-2.5 text-center text-base font-semibold leading-[1.3] rtl:leading-[1.4] transition-[background-color,border-color] duration-150 disabled:cursor-not-allowed disabled:border-disabled-bg disabled:bg-disabled-bg disabled:text-disabled print:hidden";
const onLight: Record<Variant, string> = {
  primary: "border-navy bg-navy text-white enabled-hover:border-navy-hover enabled-hover:bg-navy-hover enabled-active:border-navy-deep enabled-active:bg-navy-deep",
  secondary: "border-navy text-navy enabled-hover:bg-tint enabled-active:bg-teal-tint",
};
const onNavy: Record<Variant, string> = {
  primary: "border-white bg-white text-navy enabled-hover:border-teal-tint enabled-hover:bg-teal-tint enabled-active:border-tint enabled-active:bg-tint",
  secondary: "border-white/60 text-white enabled-hover:border-white enabled-hover:bg-white/10",
};
const look = ({ variant = "primary", onDark }: ButtonStyle, extra = "") => `${base} ${(onDark ? onNavy : onLight)[variant]} ${extra}`;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle;

export function Button({ variant, onDark, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={look({ variant, onDark }, className)} {...rest} />;
}

export const PrimaryButton = (props: Omit<ButtonProps, "variant">) => <Button {...props} variant="primary" />;

/** A link styled as a button, for calls to action that navigate. `arrow` marks the ones that open another page. */
export function ButtonLink({ variant, onDark, arrow = false, className, children, ...rest }: LinkProps & ButtonStyle & { arrow?: boolean }) {
  return (
    <Link className={look({ variant, onDark }, className)} {...rest}>
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  );
}

/** A secondary call to action: the outline pill (navy border and text), for light backgrounds. */
export function TextLink(props: LinkProps) {
  return <ButtonLink variant="secondary" arrow {...props} />;
}
