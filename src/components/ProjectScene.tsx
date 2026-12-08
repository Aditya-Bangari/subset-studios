'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import { useRef, Suspense } from 'react';
import * as THREE from 'three';
import { useDeviceTier } from '@/lib/useDeviceTier';

function ArchitecturalForm({ animate }: { animate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current || !animate) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.12;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.05;
  });

  // Three stacked architectural slabs — like a brutalist concrete monument
  return (
    <group ref={groupRef}>
      {/* Ground plate */}
      <mesh position={[0, -0.8, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.12, 3]} />
        <meshStandardMaterial color="#cad62a" roughness={0.6} metalness={0.1} />
      </mesh>

      {/* Lower volume */}
      <mesh position={[0, -0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.7, 2.2]} />
        <meshStandardMaterial color="#0f0e0a" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Cantilevered upper slab */}
      <mesh position={[0.4, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.6, 0.18, 1.6]} />
        <meshStandardMaterial color="#f3eee2" roughness={0.7} metalness={0.05} />
      </mesh>

      {/* Tall vertical element */}
      <mesh position={[-0.7, 0.6, 0.4]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.9, 0.3]} />
        <meshStandardMaterial color="#cad62a" roughness={0.5} metalness={0.15} />
      </mesh>

      {/* Crown slab */}
      <mesh position={[0.2, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.08, 1.4]} />
        <meshStandardMaterial color="#0f0e0a" roughness={0.4} metalness={0.2} />
      </mesh>
    </group>
  );
}

export default function ProjectScene() {
  const tier = useDeviceTier();
  const reduceMotion = useReducedMotion();

  const low = tier === 'low';
  const animate = !reduceMotion; // honor reduced-motion: render a still frame
  // On touch devices, orbit-drag fights vertical page scroll — disable it and
  // let the form auto-rotate instead. On reduced-motion, freeze entirely.
  const allowOrbit = !low;
  const caption = reduceMotion
    ? 'Spatial study'
    : low
      ? 'Auto-rotating · Spatial study'
      : 'Drag to rotate · Spatial study';

  return (
    <>
      <Canvas
        camera={{ position: [3.5, 2.2, 4], fov: 38 }}
        shadows={!low}
        dpr={low ? [1, 1.5] : [1, 2]}
        frameloop={reduceMotion ? 'demand' : 'always'}
        gl={{ antialias: !low, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={low ? 0.55 : 0.45} />
          <directionalLight
            position={[5, 6, 3]}
            intensity={1.6}
            castShadow={!low}
            shadow-mapSize-width={512}
            shadow-mapSize-height={512}
          />
          <directionalLight position={[-3, 2, -4]} intensity={0.3} color="#cad62a" />
          <ArchitecturalForm animate={animate} />
          {/* HDR environment is a network + GPU cost — high tier only */}
          {!low && <Environment preset="apartment" />}
          <OrbitControls
            enabled={allowOrbit}
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            minPolarAngle={Math.PI / 3.2}
            maxPolarAngle={Math.PI / 2.1}
          />
        </Suspense>
      </Canvas>

      {/* Overlay caption */}
      <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 font-mono text-[10px] tracking-[0.16em] uppercase text-ink-soft/80 backdrop-blur-sm bg-paper/40 px-2.5 py-1.5 pointer-events-none">
        {caption}
      </div>
    </>
  );
}
