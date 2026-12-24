import type { ResponsiveImage } from "@/data/images";

interface ImageContainerProps {
  image: ResponsiveImage;
  alt: string;
  /** Rendered width at each breakpoint, so the browser picks the smallest file that stays sharp. */
  sizes: string;
  priority?: boolean;
  className?: string;
}

export function ImageContainer({ image, alt, sizes, priority = false, className = "" }: ImageContainerProps) {
  // React 18 only accepts this attribute in lowercase.
  const loadingHint = { fetchpriority: priority ? "high" : "auto" };
  // `sizes` and `srcSet` come before `src`, so no browser starts on the fallback file first.
  return (
    <img
      {...loadingHint}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      sizes={sizes}
      srcSet={image.srcSet}
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt}
      className={`bg-tint object-cover ${className}`}
    />
  );
}
