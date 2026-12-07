type Props = { n: number; total: number; label: string; title: string };

const two = (n: number) => String(n).padStart(2, "0");

// Section header as a drawing sheet: hollow sheet number, "SHEET 03 / 06", serif title.
export function SheetHeading({ n, total, label, title }: Props) {
  return (
    <div className="flex flex-wrap items-end gap-x-6 gap-y-2 border-b-[1.5px] border-ink pb-4">
      <span aria-hidden className="hollow font-serif text-[88px] leading-[0.8] md:text-[120px]">
        {two(n)}
      </span>
      <div className="flex min-w-0 flex-col gap-1.5">
        <p className="m-0 font-mono text-xs uppercase tracking-[0.1em] text-ink">
          {label} {two(n)} / {two(total)}
        </p>
        <h2 className="m-0 font-serif text-4xl font-normal leading-tight tracking-tight text-text md:text-5xl">{title}</h2>
      </div>
    </div>
  );
}
