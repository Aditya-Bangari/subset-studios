export default function Ornament() {
  return (
    <div className="flex items-center justify-center gap-4 px-[var(--pad-x)] py-7 md:py-12 font-logo text-base tracking-wider">
      <span className="flex-shrink-0 h-0.5 bg-ink" style={{ flexBasis: 'clamp(40px, 8vw, 80px)' }} />
      <span>[ · · · ]</span>
      <span className="flex-shrink-0 h-0.5 bg-ink" style={{ flexBasis: 'clamp(40px, 8vw, 80px)' }} />
    </div>
  );
}
