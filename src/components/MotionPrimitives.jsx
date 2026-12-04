import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useMotionControl } from '../context/MotionControlContext';

const EASE_CLINICAL = [0.22, 1, 0.36, 1];

/**
 * AnimatedHeading
 * ---------------
 * Reveals heading words cleanly in slow motion from masked lines and applies a
 * gentle scroll-linked parallax drift synchronized with the living background.
 */
export function AnimatedHeading({
  as: Tag = 'h2',
  children,
  className = '',
  highlight = '',
  delay = 0,
}) {
  const ref = useRef(null);
  const { isMotionPaused } = useMotionControl();
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  const text = typeof children === 'string' ? children : '';
  const words = text ? text.split(' ') : [];

  if (!text) {
    return (
      <motion.div
        ref={ref}
        style={isMotionPaused ? undefined : { y: parallaxY }}
        initial={isMotionPaused ? false : { opacity: 0, y: 26 }}
        animate={isInView || isMotionPaused ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.1, delay, ease: EASE_CLINICAL }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    );
  }

  return (
    <motion.div ref={ref} style={isMotionPaused ? undefined : { y: parallaxY }}>
      <Tag className={className}>
        {words.map((word, index) => {
          const isHighlighted =
            highlight && word.toLowerCase().includes(highlight.toLowerCase());
          return (
            <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom pb-1">
              <motion.span
                className={`inline-block ${
                  isHighlighted
                    ? 'bg-gradient-to-r from-indigo-700 via-violet-600 to-rose-500 bg-clip-text text-transparent animate-gradient-text'
                    : ''
                }`}
                initial={isMotionPaused ? false : { y: '108%', opacity: 0 }}
                animate={isInView || isMotionPaused ? { y: '0%', opacity: 1 } : {}}
                transition={{
                  duration: 1.15,
                  delay: delay + index * 0.09,
                  ease: EASE_CLINICAL,
                }}
              >
                {word}
                {index < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            </span>
          );
        })}
      </Tag>
    </motion.div>
  );
}

/**
 * RevealBlock
 * -----------
 * Slow-motion GPU-composited reveal container for paragraphs, cards, and UI blocks.
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const { isMotionPaused } = useMotionControl();

  const initialOffset =
    direction === 'up'
      ? { y: 30, x: 0 }
      : direction === 'left'
        ? { x: 30, y: 0 }
        : direction === 'right'
          ? { x: -30, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      className={className}
      initial={isMotionPaused ? false : { opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1.05, delay, ease: EASE_CLINICAL }}
    >
      {children}
    </motion.div>
  );
}

/**
 * SectionHeader
 * -------------
 * Consistent section eyebrow, animated display heading, and subtitle.
 */
export function SectionHeader({
  eyebrow,
  title,
  highlight = '',
  description,
  centered = true,
  headingId,
}) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <RevealBlock>
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/75 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-800 uppercase shadow-xs backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-500" aria-hidden="true" />
          {eyebrow}
        </span>
      </RevealBlock>

      <AnimatedHeading
        as="h2"
        highlight={highlight}
        className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]"
      >
        {title}
      </AnimatedHeading>

      {headingId && <span id={headingId} className="sr-only">{title}</span>}

      {description && (
        <RevealBlock delay={0.18}>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>
        </RevealBlock>
      )}
    </div>
  );
}

/**
 * CountUpStat
 * -----------
 * Counts smoothly in slow motion from 0 to `target` when scrolled into view.
 */
export function CountUpStat({ value, suffix = '', decimals = 0, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const { isMotionPaused } = useMotionControl();
  const [displayValue, setDisplayValue] = useState(isMotionPaused ? value : 0);

  useEffect(() => {
    if (isMotionPaused) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) return;

    const duration = 2000;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplayValue(value * eased);
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, isMotionPaused]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString();

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/85 bg-white/75 p-5 shadow-sm backdrop-blur-md transition-transform duration-500 hover:-translate-y-1"
    >
      <div className="font-[family-name:var(--font-display)] text-3xl font-bold text-indigo-800 sm:text-4xl">
        {formatted}
        <span className="text-violet-600">{suffix}</span>
      </div>
      <p className="mt-1.5 text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
}
