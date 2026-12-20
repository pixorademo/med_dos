import type { ReactNode } from "react";

interface ContentCardProps {
  title?: string;
  /** Heading level, to keep the page outline in order. */
  heading?: "h3" | "h4";
  tone?: "outline" | "tint" | "raised";
  as?: "div" | "li" | "article";
  className?: string;
  children?: ReactNode;
}

const tones = {
  outline: "border-2 border-line bg-white",
  tint: "border-2 border-tint bg-tint",
  raised: "bg-white shadow-card",
};

export function ContentCard({ title, heading: Heading = "h3", tone = "outline", as: Tag = "div", className = "", children }: ContentCardProps) {
  return (
    <Tag className={`rounded-panel p-7 ${tones[tone]} ${className}`}>
      {title && <Heading className="mb-2 font-display text-xl font-semibold leading-[1.35] text-navy rtl:leading-[1.55]">{title}</Heading>}
      {children}
    </Tag>
  );
}
