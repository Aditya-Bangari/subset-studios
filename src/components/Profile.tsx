import { SITE } from '@/lib/site';
import SectionHead from './SectionHead';

export default function Profile() {
  return (
    <div className="container-page profile pb-14 md:pb-24 border-b border-[var(--rule)]" id="studio">
      <SectionHead num="04" label="The Studio" right="A Profile" />

      <h2
        className="gsap-reveal font-display font-light opsz-144 leading-[1.08] tracking-[-0.025em] max-w-[26ch] mb-10 md:mb-16"
        style={{ fontSize: 'clamp(1.7rem, 4.5vw, 3.6rem)' }}
      >
        Spaces aren&apos;t just designed — they <span className="hl-char">shape ambition</span>, culture, and identity.
      </h2>

      <div className="grid md:grid-cols-[1fr_2fr] gap-7 md:gap-16 border-t border-[var(--rule)] pt-9">
        <div className="gsap-reveal font-mono text-[10px] tracking-[0.12em] uppercase text-ink-soft">
          <dl className="space-y-5">
            <div><dt className="text-ink-faint mb-1">Founder</dt><dd className="font-display italic not-uppercase tracking-normal text-base text-ink normal-case">{SITE.founder}</dd></div>
            <div><dt className="text-ink-faint mb-1">Education</dt><dd className="font-display italic not-uppercase tracking-normal text-base text-ink normal-case">Chitkara School of Planning &amp; Architecture</dd></div>
            <div><dt className="text-ink-faint mb-1">Previously</dt><dd className="font-display italic not-uppercase tracking-normal text-base text-ink normal-case">Renesa Studios — hospitality &amp; residential</dd></div>
            <div><dt className="text-ink-faint mb-1">Founded</dt><dd className="font-display italic not-uppercase tracking-normal text-base text-ink normal-case">{SITE.founded}, {SITE.hq}</dd></div>
            <div><dt className="text-ink-faint mb-1">Disciplines</dt><dd className="font-display italic not-uppercase tracking-normal text-base text-ink normal-case">Architecture · Interior · Hospitality · Retail</dd></div>
          </dl>
        </div>

        <div className="gsap-reveal body-cols font-serif text-[15.5px] leading-[1.7] text-ink-soft">
          <p>
            I got into architecture in a roundabout way. As a kid, I was as interested in the bars and apartments on <em>How I Met Your Mother</em> as I was in the show itself. The way those rooms held the characters&apos; lives stuck with me, even before I had the word for it.
          </p>
          <p>
            That curiosity carried me to Chitkara School of Planning and Architecture. Then I joined Renesa Studios and spent a few years working on hospitality and residential projects. Renesa is where I learned the difference between an idea and a built thing. Drawing something is easy. Getting a contractor to install a brass strip exactly where you imagined it is the hard part.
          </p>
          <p>
            I started Subset in 2025 to keep asking the question I&apos;d been asking the whole time: how can a space shape ambition, culture, identity, and measurable growth? Not just how it looks, but what it does for the people in it. That&apos;s still the work.
          </p>
          <p>
            The studio is small by design. Every project gets my attention from the first sketch to the last cushion. That keeps the work honest, and the timelines reasonable.
          </p>
        </div>
      </div>
    </div>
  );
}
