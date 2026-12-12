import { Suspense, lazy } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const JarvisCoreCanvas = lazy(() =>
  import('./JarvisCoreCanvas').then((m) => ({ default: m.JarvisCoreCanvas }))
);

/**
 * Interactive JARVIS-inspired Holographic Intelligence Core.
 * Floats directly over the ivory portfolio background with no surrounding card or labels.
 */
export function HeroArtifact() {
  const prefersReduced = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, prefersReduced ? 0 : 22]);

  return (
    <motion.div
      style={{ y: parallaxY }}
      className="relative flex h-[360px] w-full items-center justify-center sm:h-[430px] lg:h-[500px]"
      aria-label="Interactive 3D holographic spherical intelligence core"
      role="img"
    >
      {/* Subtle Ambient Blue Glow on the Ivory Canvas */}
      <div
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.12)_0%,rgba(56,189,248,0.05)_48%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      {/* Lazy-loaded WebGL 3D Holographic Core */}
      <div className="relative z-10 h-full w-full">
        <Suspense fallback={null}>
          <JarvisCoreCanvas reducedMotion={prefersReduced} />
        </Suspense>
      </div>
    </motion.div>
  );
}
