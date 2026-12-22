import type { ReactNode } from "react";
import { ImageContainer } from "@/components/ui/ImageContainer";
import { container } from "@/components/ui/SectionContainer";

interface PageHeaderProps {
  title: string;
  text?: string;
  action?: ReactNode;
  image?: { src: string; width: number; height: number };
  imageAlt?: string;
}

/** Opening band of the inner pages: title on navy, with a capsule-shaped picture where there is one. */
export function PageHeader({ title, text, action, image, imageAlt = "" }: PageHeaderProps) {
  return (
    <section aria-labelledby="page-title" className="on-navy overflow-hidden bg-navy">
      <div className={`${container} grid items-end gap-12 pb-12 pt-24 lg:pb-20 lg:pt-44 ${image ? "lg:grid-cols-2 lg:gap-16 lg:pt-32" : ""}`}>
        <div>
          <h1 id="page-title" className="text-white">{title}</h1>
          {text && <p className="lead mt-4 max-w-prose text-white/85 lg:mt-6">{text}</p>}
          {action && <div className="mt-8">{action}</div>}
        </div>
        {image && <ImageContainer image={image} alt={imageAlt} priority className="aspect-[2/1] w-full rounded-media" />}
      </div>
    </section>
  );
}
