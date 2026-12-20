import type { ReactNode } from "react";

interface SectionContainerProps {
  id?: string;
  tone?: "white" | "tint" | "navy";
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}

const tones = {
  white: "bg-white",
  tint: "bg-tint",
  navy: "on-navy bg-navy text-white/85 [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white",
};

export const container = "mx-auto w-full max-w-page px-5 sm:px-8";

/** Section wrapper: one vertical rhythm and one container width for the whole site. */
export function SectionContainer({ id, tone = "white", className = "", labelledBy, children }: SectionContainerProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-section lg:py-section-lg ${tones[tone]} ${className}`}>
      <div className={container}>{children}</div>
    </section>
  );
}
