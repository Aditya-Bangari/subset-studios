type Props = {
  num: string;
  label: string;
  right?: string;
};

export default function SectionHead({ num, label, right }: Props) {
  return (
    <div className="flex justify-between items-baseline border-t border-[var(--rule)] pt-5 mb-9 md:mb-14 font-mono text-[10px] tracking-[0.2em] uppercase text-ink-soft gap-4 flex-wrap">
      <span className="flex gap-2.5 items-baseline">
        <span className="bg-char text-ink px-2 py-1 font-medium rounded-sm">Nº {num}</span>
        <span>{label}</span>
      </span>
      {right && <span>{right}</span>}
    </div>
  );
}
