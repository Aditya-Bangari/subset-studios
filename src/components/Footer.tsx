import Link from 'next/link';
import { SITE, SOCIAL, NAV_LINKS } from '@/lib/site';
import Wordmark from './Wordmark';

export default function Footer() {
  return (
    <footer
      className="bg-ink text-paper relative overflow-hidden"
      style={{ padding: 'clamp(56px, 10vw, 96px) var(--pad-x) 28px' }}
      id="contact"
    >
      {/* Availability line */}
      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-char mb-5 md:mb-7">
        ● {SITE.availability}
      </p>

      <h2
        className="font-display font-light opsz-144 leading-[0.98] tracking-[-0.035em] mb-9 md:mb-14 max-w-[18ch]"
        style={{ fontSize: 'clamp(2rem, 7vw, 6rem)' }}
      >
        To begin a project, <em className="italic text-paper/50">write to</em>{' '}
        <a
          href={`mailto:${SITE.email}`}
          className="text-char border-b-2 border-char break-words hover:opacity-70 transition-opacity"
        >
          {SITE.email}
        </a>
      </h2>

      <div
        className="grid grid-cols-2 md:grid-cols-[2.4fr_1fr_1fr_1fr] gap-6 md:gap-9 border-t border-paper/20 pt-9 font-mono text-[10px] tracking-[0.14em] uppercase text-paper/60"
      >
        <div>
          <span className="font-logo text-lg md:text-2xl tracking-tight text-paper normal-case mb-3.5 block">
            [sub.set.studios]<sup className="text-[0.5em] text-char">*</sup>
          </span>
          <div className="font-serif text-[13px] normal-case tracking-normal text-paper leading-[1.6]">
            Founded by {SITE.founder}<br />
            New Delhi 110001 · India<br />
            <span className="font-mono text-[10px] opacity-70">{SITE.coords}</span>
          </div>
        </div>
        <div>
          <h3 className="text-char mb-3.5 text-[9px] font-normal">Index</h3>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="block mb-1.5 text-paper hover:text-char">
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="text-char mb-3.5 text-[9px] font-normal">Elsewhere</h3>
          <a href={SOCIAL.instagram} target="_blank" rel="noreferrer" className="block mb-1.5 text-paper hover:text-char">
            Instagram
          </a>
          <a href={SOCIAL.linkedinPersonal} target="_blank" rel="noreferrer" className="block mb-1.5 text-paper hover:text-char">
            LinkedIn
          </a>
        </div>
        <div>
          <h3 className="text-char mb-3.5 text-[9px] font-normal">General</h3>
          <a href={`mailto:${SITE.press}`} className="block mb-1.5 text-paper hover:text-char">Press Enquiries</a>
        </div>
      </div>

      <div className="mt-10 md:mt-14 pt-6 border-t border-paper/20 flex flex-wrap gap-3.5 justify-between items-baseline font-mono text-[9px] tracking-[0.16em] uppercase text-paper/40">
        <span>© MMXXVI [sub.set.studios]<sup>*</sup> — All rights reserved</span>
        <span>Set in Archivo · Fraunces · Newsreader</span>
        <span>Issue Nº 01 · Vol. I</span>
      </div>

      {/* Giant footer wordmark */}
      <div
        className="border-t border-paper/20 pt-6"
        style={{
          margin: 'clamp(48px, 8vw, 80px) calc(var(--pad-x) * -1) -28px',
          padding: '24px var(--pad-x) 0',
        }}
      >
        <Wordmark fill="#cad62a" />
      </div>
    </footer>
  );
}
