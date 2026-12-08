'use client';

import { useEffect, useState } from 'react';

export type DeviceTier = 'low' | 'high';

/**
 * Classifies the current device for tiered 3D rendering.
 * Returns 'low' for phones / coarse-pointer / low-core / low-memory devices so
 * callers can dial back dpr, shadows, post-processing, etc. Starts optimistic
 * ('high') and downgrades after mount — safe here because the only consumer is
 * a client-only ('ssr: false') scene, so there is no hydration to mismatch.
 */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>('high');

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const narrow = window.matchMedia('(max-width: 768px)').matches;
    const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4;
    // deviceMemory is non-standard but widely supported on the devices we care about
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const lowMem = typeof mem === 'number' && mem <= 4;

    if (coarse || narrow || fewCores || lowMem) setTier('low');
  }, []);

  return tier;
}
