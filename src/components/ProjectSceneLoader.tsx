'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

// Three.js scene lazy-loaded client-side only (R3F Canvas can't be server-rendered).
// `ssr: false` is only permitted inside a Client Component, hence this wrapper.
const ProjectScene = dynamic(() => import('@/components/ProjectScene'), { ssr: false });

export default function ProjectSceneLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Only mount the WebGL context once the scene scrolls near the viewport.
  // Saves battery + initial JS work on phones, where most visitors land.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative w-full aspect-[16/10] md:aspect-[16/9] bg-paper-deep overflow-hidden"
      style={{ touchAction: 'pan-y' }}
    >
      {inView ? (
        <ProjectScene />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] tracking-[0.16em] uppercase text-ink-faint">
          Loading spatial study…
        </div>
      )}
    </div>
  );
}
