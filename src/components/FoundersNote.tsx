import SectionHead from './SectionHead';

export default function FoundersNote() {
  return (
    <div className="container-page founders-note pb-14 md:pb-24 border-b border-[var(--rule)]">
      <SectionHead num="01" label="From the Founder" right="An Introduction" />

      <div className="grid md:grid-cols-[5fr_7fr] gap-7 md:gap-16 items-start">
        <p
          className="gsap-reveal font-display font-light opsz-144 leading-[1.08] tracking-[-0.025em]"
          style={{ fontSize: 'clamp(1.6rem, 4vw, 3rem)' }}
        >
          How can a space shape{' '}
          <em className="italic hl-underline">ambition</em>
          ,{' '}
          <em className="italic hl-underline">culture</em>
          , and{' '}
          <em className="italic hl-underline">measurable growth</em>{' '}
          — not only the way it looks?
        </p>

        <div className="gsap-reveal body-cols text-[15.5px] leading-[1.7] text-ink-soft font-serif">
          <p className="drop-cap">
            That question is why Subset exists. The studio runs on a few things I keep coming back to: build slowly, use materials that age well, design rooms people actually want to be in. Most of what we do follows from there.
          </p>
          <p>
            We work across restaurants, homes, retail, and workplaces, often more than one at a time. A bar will teach you something about how a living room should be lit. A house will teach a shop how to slow down. The categories are useful for filing, less so for the work itself.
          </p>
          <p>
            You&apos;ll find twelve projects on this site. Some you might already know from a quiet evening at a bar, or a long Sunday over coffee. We hope they&apos;ve held up.
          </p>
          <p
            className="font-display italic text-base text-ink mt-7 pt-4 border-t border-[var(--rule-faint)]"
            style={{ columnSpan: 'all' as 'all' }}
          >
            — Jagdish Bangari
            <small className="block font-mono not-italic text-[10px] tracking-[0.14em] uppercase text-ink-faint mt-1">
              Founder · New Delhi · 2026
            </small>
          </p>
        </div>
      </div>
    </div>
  );
}
