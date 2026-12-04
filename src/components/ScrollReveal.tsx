import React from 'react';
import { motion } from 'motion/react';
import { EDITORIAL_EASE, useEditorialInView, useIsDesktop } from './MotionPrimitives';

interface RevealProps {
  children?: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  variant?: 'default' | 'media' | 'curtain' | 'line' | 'mask';
  delay?: number; // em ms
  duration?: number; // em ms
  distance?: number; // em px
  threshold?: number;
  triggerOnce?: boolean;
  immediate?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  direction = 'up',
  variant = 'default',
  delay = 0,
  duration,
  distance = 20,
  immediate = false,
}) => {
  const isDesktop = useIsDesktop(768);
  const { ref, isVisible, shouldReduceMotion } = useEditorialInView(immediate);

  const rawDuration =
    duration ??
    (variant === 'curtain'
      ? 920
      : variant === 'media'
        ? 840
        : variant === 'mask'
          ? 760
          : variant === 'line'
            ? 720
            : 680);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  // Mobile: transições GPU visíveis e fluídas com escalonamento suave
  if (!isDesktop) {
    const mobileDuration = Math.min(Math.max(rawDuration, 560), 760);
    const mobileDelay = immediate ? Math.min(delay, 520) : Math.min(delay, 220);

    if (variant === 'mask') {
      return (
        <div ref={ref} className={`overflow-hidden ${className}`}>
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 104%, 0)',
              transitionProperty: 'opacity, transform',
              transitionDuration: `${mobileDuration}ms`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: `${mobileDelay}ms`,
            }}
          >
            {children}
          </div>
        </div>
      );
    }

    if (variant === 'line') {
      return (
        <div
          ref={ref}
          className={className}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left center',
            transitionProperty: 'opacity, transform',
            transitionDuration: `${mobileDuration}ms`,
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            transitionDelay: `${mobileDelay}ms`,
          }}
        >
          {children}
        </div>
      );
    }

    if (variant === 'curtain' || variant === 'media') {
      return (
        <div ref={ref} className={`overflow-hidden ${className}`}>
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible
                ? 'translate3d(0, 0, 0) scale(1)'
                : 'translate3d(0, 18px, 0) scale(1.06)',
              transitionProperty: 'opacity, transform',
              transitionDuration: `${Math.min(rawDuration, 780)}ms`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: `${mobileDelay}ms`,
            }}
          >
            {children}
          </div>
        </div>
      );
    }

    const mobileOffset = direction === 'none' ? 0 : Math.min(distance, 18);
    const mobileInitialTransform =
      direction === 'down'
        ? `translate3d(0, -${mobileOffset}px, 0)`
        : direction === 'left'
          ? `translate3d(${mobileOffset}px, 0, 0)`
          : direction === 'right'
            ? `translate3d(-${mobileOffset}px, 0, 0)`
            : mobileOffset > 0
              ? `translate3d(0, ${mobileOffset}px, 0)`
              : 'none';

    return (
      <div
        ref={ref}
        className={className}
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible
            ? mobileOffset > 0
              ? 'translate3d(0, 0, 0)'
              : 'none'
            : mobileInitialTransform,
          transitionProperty: 'opacity, transform',
          transitionDuration: `${mobileDuration}ms`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          transitionDelay: `${mobileDelay}ms`,
        }}
      >
        {children}
      </div>
    );
  }

  // Desktop: coreografia completa em Motion
  const effectiveDuration = rawDuration / 1000;
  const effectiveDelay = delay / 1000;

  if (variant === 'mask') {
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ opacity: 0, y: '105%' }}
          animate={isVisible ? { opacity: 1, y: '0%' } : { opacity: 0, y: '105%' }}
          transition={{
            duration: effectiveDuration,
            delay: effectiveDelay,
            ease: EDITORIAL_EASE,
          }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  if (variant === 'line') {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scaleX: 0 }}
        animate={isVisible ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
        style={{ transformOrigin: 'left center' }}
        transition={{
          duration: effectiveDuration,
          delay: effectiveDelay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === 'curtain') {
    return (
      <motion.div
        ref={ref}
        initial={{
          opacity: 0,
          scale: 1.045,
          clipPath: 'inset(10% 0% 0% 0%)',
        }}
        animate={
          isVisible
            ? { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }
            : { opacity: 0, scale: 1.045, clipPath: 'inset(10% 0% 0% 0%)' }
        }
        transition={{
          duration: effectiveDuration,
          delay: effectiveDelay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  if (variant === 'media') {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 1.028 }}
        animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.028 }}
        transition={{
          duration: effectiveDuration,
          delay: effectiveDelay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  const getInitialOffset = () => {
    switch (direction) {
      case 'up':
        return { x: 0, y: distance };
      case 'down':
        return { x: 0, y: -distance };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      case 'none':
      default:
        return { x: 0, y: 0 };
    }
  };

  const initialOffset = getInitialOffset();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: initialOffset.x, y: initialOffset.y }}
      animate={isVisible ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: initialOffset.x, y: initialOffset.y }}
      transition={{
        duration: effectiveDuration,
        delay: effectiveDelay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
