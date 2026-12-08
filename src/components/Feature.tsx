import Link from 'next/link';
import type { Project } from '@/lib/projects';
import SectionHead from './SectionHead';

export default function Feature({ project }: { project: Project }) {
  return (
    <div className="container-page feature pb-14 md:pb-24 border-b border-[var(--rule)]">
      <SectionHead num="03" label="Cover Story" right="The Feature" />

      <div className="grid md:grid-cols-2 gap-6 md:gap-12 mb-9 md:mb-12 items-end border-t border-[var(--rule)] pt-6">
        <div className="gsap-reveal">
          <span className="inline-block bg-ink text-char px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase mb-4">
            Project {project.number} · {project.year}
          </span>
          <h2
            className="font-display font-light opsz-144 leading-[0.92] tracking-[-0.035em]"
            style={{ fontSize: 'clamp(2.2rem, 6vw, 5.5rem)' }}
          >
            {project.name}
            <br />
            <em className="italic text-ink-soft">{project.subtitle}</em>
          </h2>
        </div>
        <div className="gsap-reveal">
          {project.intro && (
            <p
              className="font-display italic font-light text-ink-soft max-w-[42ch]"
              style={{ fontSize: 'clamp(1rem, 1.4vw, 1.3rem)', lineHeight: 1.4 }}
            >
              {project.intro}
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 font-mono text-[10px] tracking-[0.14em] uppercase text-ink-faint">
            <span><strong className="text-ink-soft font-medium">Location</strong>&nbsp;{project.location}</span>
            {project.area && <span><strong className="text-ink-soft font-medium">Area</strong>&nbsp;{project.area}</span>}
            <span><strong className="text-ink-soft font-medium">Year</strong>&nbsp;{project.year}</span>
            {project.status && <span><strong className="text-ink-soft font-medium">Status</strong>&nbsp;{project.status}</span>}
          </div>
        </div>
      </div>

      {/* Hero image */}
      {project.gallery?.[0] && (
        <>
          <div className="gsap-reveal overflow-hidden bg-paper-deep aspect-[16/9] mb-3 group">
            <img
              src={project.gallery[0].src}
              alt={project.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              style={{ filter: 'saturate(0.85) contrast(0.96)' }}
            />
          </div>
          <p className="font-display italic text-[13px] text-ink-soft leading-[1.35] mb-10">
            <small className="font-mono not-italic text-[9px] tracking-[0.16em] uppercase text-ink-faint mr-2 border-r border-[var(--rule)] pr-2">
              {project.gallery[0].plate}
            </small>
            {project.gallery[0].caption}
          </p>
        </>
      )}

      {project.body && (
        <div className="grid md:grid-cols-2 gap-7 md:gap-14 mt-6">
          {[project.body.slice(0, Math.ceil(project.body.length / 2)), project.body.slice(Math.ceil(project.body.length / 2))].map((col, i) => (
            <div key={i} className="gsap-reveal font-serif text-[16px] md:text-[16px] leading-[1.7] text-ink md:text-justify hyphens-auto">
              {col.map((p, j) => (
                <p key={j} className="mb-3.5">{p}</p>
              ))}
            </div>
          ))}
        </div>
      )}

      {project.pullQuote && (
        <blockquote className="gsap-reveal pull-quote">{project.pullQuote}</blockquote>
      )}

      {/* Secondary spread */}
      {project.gallery && project.gallery.length > 1 && (
        <>
          <div className="grid grid-cols-12 gap-3 md:gap-5 gsap-reveal mb-3">
            {project.gallery[1] && (
              <div className="col-span-12 md:col-span-8 aspect-[4/3] md:aspect-[4/3] overflow-hidden bg-paper-deep group">
                <img
                  src={project.gallery[1].src}
                  alt={project.gallery[1].caption ?? ''}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  style={{ filter: 'saturate(0.85) contrast(0.96)' }}
                />
              </div>
            )}
            {project.gallery[2] && (
              <div className="col-span-12 md:col-span-4 aspect-[4/3] md:aspect-[3/4] overflow-hidden bg-paper-deep group">
                <img
                  src={project.gallery[2].src}
                  alt={project.gallery[2].caption ?? ''}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  style={{ filter: 'saturate(0.85) contrast(0.96)' }}
                />
              </div>
            )}
          </div>
          <div className="grid md:grid-cols-2 gap-4 md:gap-14 mt-3">
            {project.gallery.slice(1, 3).map((g, i) => (
              <p key={i} className="font-display italic text-[13px] text-ink-soft leading-[1.35]">
                <small className="font-mono not-italic text-[9px] tracking-[0.16em] uppercase text-ink-faint mr-2 border-r border-[var(--rule)] pr-2">
                  {g.plate}
                </small>
                <em>{g.caption}</em>
              </p>
            ))}
          </div>
        </>
      )}

      <div className="mt-12 md:mt-16 text-center">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase border-b border-ink pb-2 hover:gap-5 transition-[gap] duration-500"
        >
          Read the full feature <span>→</span>
        </Link>
      </div>
    </div>
  );
}
