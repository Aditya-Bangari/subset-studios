'use client';

import { useEffect } from 'react';

export default function ScrollReveal() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let cleanup: (() => void) | undefined;

    // If GSAP fails to load for any reason, force the content visible rather than
    // leaving JS-hidden ('.gsap-reveal') sections permanently blank.
    const revealAll = () => {
      document.querySelectorAll<HTMLElement>('.gsap-reveal').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
    };

    (async () => {
      try {
        const { gsap } = await import('gsap');
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          });
        });

        // Footer giant wordmark drift
        const footerMark = document.querySelector('footer svg');
        if (footerMark) {
          gsap.fromTo(
            footerMark,
            { xPercent: -2 },
            {
              xPercent: 2,
              ease: 'none',
              scrollTrigger: {
                trigger: footerMark.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
              },
            }
          );
        }
        });

        cleanup = () => ctx.revert();
      } catch {
        revealAll();
      }
    })();

    return () => {
      cleanup?.();
    };
  }, []);

  return null;
}
