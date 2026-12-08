import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import SectionHead from '@/components/SectionHead';
import PageTransition from '@/components/PageTransition';
import ProjectScene from '@/components/ProjectSceneLoader';
import { PROJECTS, getProject } from '@/lib/projects';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: 'Project not found' };
  return {
    title: `${p.name} — ${p.subtitle}`,
    description: p.intro ?? `${p.name}, a ${p.typology.toLowerCase()} project in ${p.location} (${p.year}) by Subset Studios.`,
    openGraph: { images: [p.cover] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <PageTransition>
      <Nav />

      {/* Project hero — full-bleed cover image with title overlay */}
      <section className="relative bg-ink text-paper overflow-hidden">
        <div className="relative aspect-[4/5] md:aspect-[16/9] w-full overflow-hidden">
          <img
            src={project.cover}
            alt={project.name}
            className="w-full h-full object-cover"
            style={{ filter: 'saturate(0.85) contrast(0.96) brightness(0.7)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-transparent" />
          <div
            className="absolute inset-0 flex flex-col justify-end"
            style={{ padding: 'clamp(20px, 4vw, 56px) var(--pad-x)' }}
          >
            <div className="grid md:grid-cols-2 gap-4 md:gap-12 items-end">
              <div>
                <span className="inline-block bg-char text-ink px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase mb-4">
                  Project {project.number} · {project.year}
                </span>
                <h1
                  className="font-display font-light opsz-144 leading-[0.9] tracking-[-0.035em]"
                  style={{ fontSize: 'clamp(2.4rem, 7vw, 6.5rem)' }}
                >
                  {project.name}
                </h1>
                <p
                  className="font-display italic font-light text-paper/80 mt-2"
                  style={{ fontSize: 'clamp(1.1rem, 2vw, 1.8rem)' }}
                >
                  {project.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-3 font-mono text-[10px] tracking-[0.14em] uppercase text-paper/70">
                <span><strong className="text-paper">Location</strong>&nbsp;{project.location}</span>
                {project.area && <span><strong className="text-paper">Area</strong>&nbsp;{project.area}</span>}
                <span><strong className="text-paper">Year</strong>&nbsp;{project.year}</span>
                <span><strong className="text-paper">Typology</strong>&nbsp;{project.typology}</span>
                {project.status && <span><strong className="text-paper">Status</strong>&nbsp;{project.status}</span>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial body */}
      <div className="container-page pb-14 md:pb-24 border-b border-[var(--rule)]">
        <SectionHead num="" label={`Project ${project.number} · ${project.typology}`} right={`Folio p. ${project.folio}`} />

        {project.intro && (
          <p
            className="gsap-reveal font-display font-light italic opsz-144 leading-[1.12] tracking-[-0.018em] max-w-[36ch] mb-12 md:mb-16"
            style={{ fontSize: 'clamp(1.5rem, 3.6vw, 2.6rem)' }}
          >
            {project.intro}
          </p>
        )}

        {project.body && (
          <div className="grid md:grid-cols-2 gap-7 md:gap-14">
            {[
              project.body.slice(0, Math.ceil(project.body.length / 2)),
              project.body.slice(Math.ceil(project.body.length / 2)),
            ].map((col, i) => (
              <div
                key={i}
                className="gsap-reveal font-serif text-[16px] leading-[1.7] text-ink md:text-justify hyphens-auto"
              >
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
      </div>

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="container-page pb-14 md:pb-24 border-b border-[var(--rule)]">
          <SectionHead num="" label="The Spread" right="Plates" />
          <div className="space-y-8 md:space-y-12">
            {project.gallery.map((g, i) => (
              <figure key={i} className="gsap-reveal">
                <div className={`overflow-hidden bg-paper-deep group ${
                  i % 3 === 0 ? 'aspect-[16/9]' : i % 3 === 1 ? 'aspect-[4/5] md:aspect-[5/4]' : 'aspect-[3/2]'
                }`}>
                  <img
                    src={g.src}
                    alt={g.caption ?? ''}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    style={{ filter: 'saturate(0.85) contrast(0.96)' }}
                  />
                </div>
                {g.caption && (
                  <figcaption className="font-display italic text-[13px] md:text-[15px] text-ink-soft leading-[1.4] mt-3">
                    <small className="font-mono not-italic text-[9px] tracking-[0.16em] uppercase text-ink-faint mr-2 border-r border-[var(--rule)] pr-2">
                      {g.plate ?? `Plate ${i + 1}`}
                    </small>
                    {g.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Three.js spatial study */}
      <div className="container-page pb-14 md:pb-24 border-b border-[var(--rule)]">
        <SectionHead num="" label="Spatial Study" right="Interactive · Drag to Rotate" />
        <div className="gsap-reveal">
          <ProjectScene />
        </div>
        <p className="font-display italic text-[13px] md:text-[15px] text-ink-soft leading-[1.4] mt-3 max-w-[60ch]">
          <small className="font-mono not-italic text-[9px] tracking-[0.16em] uppercase text-ink-faint mr-2 border-r border-[var(--rule)] pr-2">
            Form Study
          </small>
          A massing diagram capturing the project&apos;s primary volumes and material logic — chartreuse plinth, anchored mass, cantilever, vertical accent.
        </p>
      </div>

      {/* Next / Previous nav */}
      <div className="container-page pb-14 md:pb-24">
        <SectionHead num="" label="Continue Reading" right="Next in the Index" />
        <div className="grid md:grid-cols-2 gap-4 md:gap-8">
          <Link
            href={`/projects/${prev.slug}`}
            className="group block border-t border-ink pt-6 hover:pl-3 transition-[padding] duration-500"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint">← Previous · {prev.number}</span>
            <h3
              className="font-display font-light opsz-96 leading-tight tracking-tight mt-1.5"
              style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)' }}
            >
              {prev.name} <em className="italic text-ink-soft">— {prev.subtitle}</em>
            </h3>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group block border-t border-ink pt-6 md:text-right hover:pr-3 transition-[padding] duration-500"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-faint">Next · {next.number} →</span>
            <h3
              className="font-display font-light opsz-96 leading-tight tracking-tight mt-1.5"
              style={{ fontSize: 'clamp(1.4rem, 3vw, 2.2rem)' }}
            >
              {next.name} <em className="italic text-ink-soft">— {next.subtitle}</em>
            </h3>
          </Link>
        </div>
      </div>

      <Footer />
      <ScrollReveal />
    </PageTransition>
  );
}
