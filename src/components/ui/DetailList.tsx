interface DetailListProps {
  items: readonly { title: string; text: string }[];
}

/** Ruled rows of a short term and its explanation. */
export function DetailList({ items }: DetailListProps) {
  return (
    <dl className="border-t border-navy/25">
      {items.map((item) => (
        <div key={item.title} className="grid gap-x-10 gap-y-1 border-b border-navy/25 py-6 md:grid-cols-[12rem_1fr]">
          <dt className="font-display text-lg font-semibold text-navy">{item.title}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  );
}
