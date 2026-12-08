import { CLIENTS } from '@/lib/site';

export default function Clients() {
  return (
    <section
      className="max-w-[1320px] mx-auto text-center border-b border-[var(--rule)]"
      style={{ padding: 'clamp(48px, 8vw, 72px) var(--pad-x)' }}
      id="clients"
    >
      <div className="inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.32em] uppercase text-ink-soft mb-9">
        <span className="w-8 h-0.5 bg-char" />
        Selected Clients
        <span className="w-8 h-0.5 bg-char" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-16 items-center max-w-[760px] mx-auto">
        {CLIENTS.map((c) => (
          <div
            key={c.name}
            className="gsap-reveal font-display italic font-light text-ink"
            style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2rem)' }}
          >
            {c.name}
          </div>
        ))}
      </div>
    </section>
  );
}
