import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function useIsDesktop(breakpoint = 768) {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth >= breakpoint;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(`(min-width: ${breakpoint}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);

  return isDesktop;
}

/**
 * Observer singleton compartilhado para zero overhead de scroll listeners,
 * disparando animações exatamente quando o bloco entra na área visível.
 */
type RevealCallback = () => void;
const sharedCallbacks = new Map<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = sharedCallbacks.get(entry.target);
            if (cb) {
              cb();
              sharedCallbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
            }
          }
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px -24px 0px' }
    );
  }
  return sharedObserver;
}

export function useEditorialInView(immediate = false) {
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState<boolean>(Boolean(shouldReduceMotion));
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      setIsVisible(true);
      return;
    }

    const triggerAfterPaint = () => {
      let raf1 = 0;
      let raf2 = 0;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setIsVisible(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    };

    if (immediate) {
      return triggerAfterPaint();
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top <= vh - 20 && rect.bottom >= 0) {
      return triggerAfterPaint();
    }

    const observer = getSharedObserver();
    if (!observer) {
      return triggerAfterPaint();
    }

    sharedCallbacks.set(el, () => setIsVisible(true));
    observer.observe(el);

    return () => {
      sharedCallbacks.delete(el);
      observer.unobserve(el);
    };
  }, [immediate, shouldReduceMotion]);

  return { ref, isVisible, shouldReduceMotion };
}

/**
 * Tipografia cinética com máscara por palavra em desktop e mobile:
 * CSS GPU-composited no mobile para 60fps constante e Motion no desktop.
 */
interface SplitTextRevealProps {
  text: string;
  className?: string;
  immediate?: boolean;
  baseDelay?: number; // segundos
  wordStagger?: number; // segundos
  duration?: number; // segundos
}

export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  className = '',
  immediate = false,
  baseDelay = 0.06,
  wordStagger = 0.055,
  duration = 0.72,
}) => {
  const { ref, isVisible, shouldReduceMotion } = useEditorialInView(immediate);
  const isDesktop = useIsDesktop(768);
  const words = text.split(' ');

  if (shouldReduceMotion) {
    return <span className={`block ${className}`}>{text}</span>;
  }

  if (!isDesktop) {
    return (
      <span ref={ref} className={`block ${className}`} aria-label={text}>
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-bottom py-[0.08em] -my-[0.08em]"
            style={{ marginRight: i < words.length - 1 ? '0.24em' : 0 }}
            aria-hidden="true"
          >
            <span
              className="inline-block"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 108%, 0)',
                transitionProperty: 'opacity, transform',
                transitionDuration: '620ms',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                transitionDelay: `${Math.round((baseDelay + i * Math.min(wordStagger, 0.045)) * 1000)}ms`,
              }}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    );
  }

  return (
    <span ref={ref} className={`block ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom py-[0.08em] -my-[0.08em]"
          style={{ marginRight: i < words.length - 1 ? '0.24em' : 0 }}
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '108%', opacity: 0 }}
            animate={
              isVisible
                ? { y: '0%', opacity: 1 }
                : { y: '108%', opacity: 0 }
            }
            transition={{
              duration,
              delay: baseDelay + i * wordStagger,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/**
 * Atração magnética sutil com física de mola para botões principais no desktop.
 */
interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  className = '',
  strength = 0.2,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHover(mq.matches);
  }, []);

  if (shouldReduceMotion || !canHover) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Parallax interno montado apenas no desktop para zerar custo de scroll no mobile.
 */
interface ScrollParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  yRange?: [number, number];
  scaleRange?: [number, number];
}

const DesktopParallaxInner: React.FC<ScrollParallaxFrameProps> = ({
  children,
  className = '',
  yRange = [-16, 16],
  scaleRange = [1.08, 1.0],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.25,
  });

  const y = useTransform(smoothProgress, [0, 1], yRange);
  const scale = useTransform(smoothProgress, [0, 0.65, 1], [scaleRange[0], scaleRange[1], scaleRange[1]]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

export const ScrollParallaxFrame: React.FC<ScrollParallaxFrameProps> = ({
  children,
  className = '',
  yRange,
  scaleRange,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop(768);

  if (shouldReduceMotion || !isDesktop) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <DesktopParallaxInner className={className} yRange={yRange} scaleRange={scaleRange}>
      {children}
    </DesktopParallaxInner>
  );
};

/**
 * Cartão com inclinação 3D sutil e reflexo de luz direcional no cursor (desktop fine pointer).
 */
interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  tiltMax?: number;
}

const DesktopSpotlightInner: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  tiltMax = 2.8,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24 });
  const spotlightOpacity = useMotionValue(0);
  const smoothOpacity = useSpring(spotlightOpacity, { stiffness: 200, damping: 25 });

  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${mouseX}% ${mouseY}%, rgba(197, 168, 105, 0.14), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    mouseX.set(px * 100);
    mouseY.set(py * 100);
    rotateYRaw.set((px - 0.5) * tiltMax * 2);
    rotateXRaw.set(-(py - 0.5) * tiltMax * 2);
    spotlightOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    spotlightOpacity.set(0);
  };

  return (
    <div style={{ perspective: 900 }} className={className}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: sheenBackground,
            opacity: smoothOpacity,
          }}
        />
      </motion.div>
    </div>
  );
};

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  tiltMax = 2.8,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanHover(mq.matches);
  }, []);

  if (shouldReduceMotion || !canHover) {
    return <div className={className}>{children}</div>;
  }

  return (
    <DesktopSpotlightInner className={className} tiltMax={tiltMax}>
      {children}
    </DesktopSpotlightInner>
  );
};
