'use client';

import { useEffect, useRef } from 'react';
import Clock from './Clock';

export default function Cover() {
  const coverRef = useRef<HTMLElement>(null);

  // Intro reveal is handled in CSS (so the hero can never fail to a blank screen).
  // GSAP here only adds an optional scroll parallax — wrapped so any failure is silent.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        const cover = coverRef.current;
        if (!cover) return;

        const ctx = gsap.context(() => {
          gsap.to('.wordmark-wrap', {
            yPercent: -10,
            scale: 0.96,
            ease: 'none',
            scrollTrigger: { trigger: cover, start: 'top top', end: 'bottom top', scrub: 0.6 },
          });
        }, cover);

        cleanup = () => ctx.revert();
      } catch {
        /* parallax is a progressive enhancement — ignore */
      }
    })();

    return () => {
      cleanup?.();
    };
  }, []);

  // After the intro plays, gently glide the visitor into the next section.
  // Custom eased tween (slow easeInOutCubic) so it feels tasteful rather than
  // snappy. Bails the moment the visitor takes over, and skips reduced-motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cancelled = false;
    let raf = 0;
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;

    const restore = () => {
      html.style.scrollBehavior = prevBehavior;
    };

    // Real user intent — not the scroll events our own tween emits.
    const cancel = () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      restore();
    };
    const opts: AddEventListenerOptions = { passive: true, once: true };
    window.addEventListener('wheel', cancel, opts);
    window.addEventListener('touchstart', cancel, opts);
    window.addEventListener('keydown', cancel, opts);

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const timer = setTimeout(() => {
      if (cancelled) return;
      const cover = coverRef.current;
      const target = cover?.offsetHeight ?? window.innerHeight;
      const start = window.scrollY;
      const distance = target - start;
      if (distance <= 0) return;

      const duration = 1600;
      let startTime: number | null = null;
      html.style.scrollBehavior = 'auto'; // don't let CSS smooth fight the tween

      const step = (now: number) => {
        if (cancelled) return;
        if (startTime === null) startTime = now;
        const progress = Math.min((now - startTime) / duration, 1);
        window.scrollTo(0, start + distance * easeInOutCubic(progress));
        if (progress < 1) {
          raf = requestAnimationFrame(step);
        } else {
          restore();
        }
      };
      raf = requestAnimationFrame(step);
    }, 1500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      restore();
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('keydown', cancel);
    };
  }, []);

  return (
    <section
      ref={coverRef}
      className="cover-section relative bg-char text-ink overflow-hidden grid"
      style={{
        height: '100svh',
        padding: 'clamp(18px, 4vw, 32px) var(--pad-x)',
        gridTemplateRows: 'auto 1fr auto',
        gap: 'clamp(28px, 6vh, 56px)',
        willChange: 'clip-path, height',
      }}
    >
      {/* Top meta — hidden for now (set the guard to true to restore) */}
      {false && (
      <div className="grid grid-cols-2 md:grid-cols-3 items-start font-mono text-[9px] md:text-[11px] tracking-[0.16em] uppercase gap-4">
        <div className="gsap-fade top-meta">
          <span className="block opacity-55 text-[9px] mb-1">Established</span>
          <span>Two thousand &amp; twenty-five</span>
        </div>
        <div className="gsap-fade top-meta text-center hidden md:block">
          <span className="block opacity-55 text-[9px] mb-1">Discipline</span>
          <span>Architecture · Interior</span>
        </div>
        <div className="gsap-fade top-meta text-right">
          <span className="block opacity-55 text-[9px] mb-1">Index ●</span>
          <Clock showCity />
        </div>
      </div>
      )}

      {/* Wordmark — real text in the logo face so glyphs never distort */}
      <div
        className="wordmark-wrap place-self-center w-full flex justify-center overflow-visible"
        style={{ gridRow: '1 / -1' }}
      >
        <span
          className="wordmark-anim font-logo text-ink tracking-[-0.03em] whitespace-nowrap"
          style={{ fontSize: 'clamp(2rem, 10.5vw, 6.5rem)' }}
        >
          [sub.set.studios]<sup className="text-[0.5em] align-super">*</sup>
        </span>
      </div>

      {/* Bottom meta — hidden for now (set the guard to true to restore) */}
      {false && (
      <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-4 md:gap-5">
        <p
          className="gsap-fade bottom-meta font-display font-light italic max-w-[30ch] opsz-96"
          style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.3rem)', lineHeight: 1.3 }}
        >
          An architecture and interior practice. Based in Delhi, working across India.
        </p>
        <p
          className="gsap-fade bottom-meta font-display font-light italic max-w-[30ch] md:max-w-none md:text-center opsz-96"
          style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.3rem)', lineHeight: 1.3 }}
        >
          Founded by Jagdish Bangari — <em>New Delhi, 2025.</em>
        </p>
        <p
          className="gsap-fade bottom-meta font-display font-light italic max-w-[30ch] md:max-w-none md:text-right md:justify-self-end opsz-96"
          style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.3rem)', lineHeight: 1.3 }}
        >
          Twelve built works &amp; counting — <em>across Delhi, Gurugram, Pune &amp; Chandigarh.</em>
        </p>
      </div>
      )}

      {/* Scroll cue */}
      <div className="scroll-cue absolute left-1/2 -translate-x-1/2 bottom-2 flex flex-col items-center gap-1.5 font-mono text-[8px] md:text-[9px] tracking-[0.24em] uppercase text-ink/70 pointer-events-none">
        <span>Scroll</span>
        <span className="block w-px h-4 md:h-5 bg-ink/50" />
      </div>
    </section>
  );
}
