import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import SectionHead from '@/components/SectionHead';
import { SITE, SOCIAL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Begin a project with Subset Studios — write to studio@subsetstudio.com.',
};

export default function ContactPage() {
  return (
    <PageTransition>
      <Nav />
      <section
        className="bg-paper text-ink min-h-[60vh]"
        style={{ padding: 'clamp(64px, 10vw, 120px) var(--pad-x) clamp(56px, 10vw, 96px)' }}
      >
        <SectionHead num="" label="Contact" right="Open Commissions" />

        {/* Availability — prominent */}
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-6">
          <span className="inline-block w-2 h-2 rounded-full bg-char mr-2 align-middle" />
          {SITE.availability}
        </p>

        <h1
          className="font-display font-light opsz-144 leading-[0.96] tracking-[-0.035em] max-w-[20ch] mb-12 md:mb-16"
          style={{ fontSize: 'clamp(2.4rem, 8vw, 7rem)' }}
        >
          To <em className="italic">begin a project</em>, write to{' '}
          <a
            href={`mailto:${SITE.email}`}
            className="border-b-2 border-ink hover:bg-char transition-colors duration-300 break-words"
          >
            {SITE.email}
          </a>
        </h1>

        <div className="grid md:grid-cols-3 gap-7 md:gap-12 border-t border-[var(--rule)] pt-9">
          <div>
            <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-faint mb-3">Studio</h3>
            <p className="font-display italic text-lg md:text-xl text-ink leading-tight">
              Founded by Jagdish Bangari<br />
              New Delhi 110001<br />
              India
            </p>
            <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-soft mt-3">
              {SITE.coords}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-faint mb-3">Press &amp; Media</h3>
            <a
              href={`mailto:${SITE.press}`}
              className="font-display italic text-lg md:text-xl text-ink hover:bg-char transition-colors duration-300"
            >
              {SITE.press}
            </a>
          </div>

          <div>
            <h3 className="font-mono text-[10px] tracking-[0.18em] uppercase text-ink-faint mb-3">Elsewhere</h3>
            <div className="space-y-1.5 font-display italic text-lg md:text-xl text-ink">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noreferrer"
                className="block hover:bg-char transition-colors duration-300 w-fit"
              >
                Instagram
              </a>
              <a
                href={SOCIAL.linkedinPersonal}
                target="_blank"
                rel="noreferrer"
                className="block hover:bg-char transition-colors duration-300 w-fit"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageTransition>
  );
}
