/** Arrow along the reading direction: right in English, left in Arabic. */
export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true" className={`h-3.5 w-5 shrink-0 fill-none stroke-current stroke-2 rtl:-scale-x-100 ${className}`}>
      <path d="M1 7h17M12.5 1.5L18 7l-5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
