interface ImageContainerProps {
  image: { src: string; width: number; height: number };
  alt: string;
  priority?: boolean;
  /** Mirror in Arabic, so the subject stays on the far side of the text. */
  mirror?: boolean;
  className?: string;
}

export function ImageContainer({ image, alt, priority = false, mirror = false, className = "" }: ImageContainerProps) {
  // React 18 only accepts this attribute in lowercase.
  const loadingHint = { fetchpriority: priority ? "high" : "auto" };
  return (
    <img
      {...image}
      {...loadingHint}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`object-cover ${mirror ? "rtl:-scale-x-100" : ""} ${className}`}
    />
  );
}
