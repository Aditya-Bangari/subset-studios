'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '@/lib/projects';
import SectionHead from './SectionHead';

export default function ContentsList() {
  const [active, setActive] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const followRef = useRef({ target: { x: 0, y: 0 }, current: { x: 0, y: 0 }, raf: 0 });

  useEffect(() => {
    const f = followRef.current;
    const tick = () => {
      f.current.x += (f.target.x - f.current.x) * 0.18;
      f.current.y += (f.target.y - f.current.y) * 0.18;
      if (previewRef.current) {
        previewRef.current.style.left = f.current.x + 'px';
        previewRef.current.style.top = f.current.y + 'px';
      }
      if (active) f.raf = requestAnimationFrame(tick);
    };

    const move = (e: MouseEvent) => {
      if (!active) return;
      f.target.x = e.clientX;
      f.target.y = e.clientY;
      if (f.current.x === 0 && f.current.y === 0) {
        f.current.x = f.target.x;
        f.current.y = f.target.y;
      }
    };

    window.addEventListener('mousemove', move);
    if (active) {
      f.raf = requestAnimationFrame(tick);
    }
    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(f.raf);
    };
  }, [active]);

  useEffect(() => {
    if (active && imgRef.current) {
      const proj = PROJECTS.find((p) => p.slug === active);
      if (proj && imgRef.current.src !== proj.cover) imgRef.current.src = proj.cover;
    }
  }, [active]);

  return (
    <div className="container-page contents-list pb-14 md:pb-24 border-b border-[var(--rule)]" id="work">
      <SectionHead num="02" label="Selected Work" right="Twelve Projects · 2019 – 2025" />

      <ul className="list-none group/list">
        {PROJECTS.map((p, i) => (
          <li
            key={p.slug}
            className="gsap-reveal"
            onMouseEnter={() => setActive(p.slug)}
            onMouseLeave={() => setActive(null)}
          >
            <Link
              href={`/projects/${p.slug}`}
              className={`
                grid md:grid-cols-[90px_1fr_auto_90px] grid-cols-[auto_1fr_auto]
                gap-3 md:gap-7 items-baseline py-4 md:py-5
                border-b border-[var(--rule-faint)]
                ${i === 0 ? 'border-t border-[var(--rule)]' : ''}
                relative cursor-pointer
                transition-[padding,opacity] duration-400
                hover:pl-4 md:hover:pl-6
                group-hover/list:opacity-40 hover:!opacity-100
              `}
            >
              <span
                className="absolute left-0 top-0 bottom-0 w-[3px] bg-char origin-top scale-y-0 transition-transform duration-500"
                style={{ transitionTimingFunction: 'cubic-bezier(.7,0,.2,1)' }}
                data-rule
              />
              <span className="font-mono text-[11px] text-ink-faint tracking-[0.08em]">
                <em className="not-italic text-ink font-medium">{p.number}</em> · {p.year}
              </span>
              <span
                className="font-display font-light opsz-96 leading-[1.05] tracking-[-0.018em]"
                style={{ fontSize: 'clamp(1.2rem, 2.4vw, 2rem)' }}
              >
                {p.name} <em className="italic text-ink-soft">— {p.subtitle}</em>
              </span>
              <span className="hidden md:inline font-mono text-[10px] tracking-[0.14em] uppercase text-ink-soft">
                {p.typology} · {p.location}
              </span>
              <span className="font-display italic text-[13px] md:text-[15px] text-ink-soft text-right">
                <span className="hidden md:inline-block w-10 h-px bg-[var(--rule)] mr-2.5 align-middle" />
                p. {p.folio}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Hover preview — desktop only via CSS */}
      <div
        ref={previewRef}
        className={`
          fixed pointer-events-none overflow-hidden z-50 rounded-sm
          transition-[opacity,transform] duration-500
          [@media(hover:none)]:hidden
        `}
        style={{
          width: 280,
          height: 360,
          opacity: active ? 0.92 : 0,
          transform: active
            ? 'translate(-50%, -50%) scale(1) rotate(0deg)'
            : 'translate(-50%, -50%) scale(0.85) rotate(-3deg)',
          boxShadow:
            '0 1px 1px rgba(15,14,10,0.04), 0 20px 40px -16px rgba(15,14,10,0.25), 0 40px 80px -30px rgba(15,14,10,0.35)',
          willChange: 'transform, opacity',
          transitionTimingFunction: 'cubic-bezier(.2,.7,.2,1)',
        }}
      >
        <img
          ref={imgRef}
          alt=""
          className="w-full h-full object-cover"
          style={{
            filter: 'saturate(0.88) contrast(0.96)',
            transform: active ? 'scale(1)' : 'scale(1.05)',
            transition: 'transform 1.2s cubic-bezier(.2,.7,.2,1)',
          }}
        />
      </div>
    </div>
  );
}
