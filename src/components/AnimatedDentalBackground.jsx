import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useMotionControl } from '../context/MotionControlContext';

/**
 * AnimatedDentalBackground
 * ------------------------
 * Slow-motion, scroll-synchronized & cursor-responsive multi-color living background.
 *
 * Color & Motion Choreography:
 * - Uses a damped, weighted Framer Motion spring (`stiffness: 22, damping: 28, mass: 1.6`)
 *   so background orbs and wave ribbons glide in silky slow motion alongside text.
 * - Crossfades smoothly across rich Sapphire Indigo, Royal Violet, Ice Cyan,
 *   Warm Rose-Coral, and Champagne-Gold hues as the user scrolls section by section.
 * - Ambient orbs breathe slowly over 24–32s loops while shimmer particles drift gently.
 */
export default function AnimatedDentalBackground() {
  const { isMotionPaused } = useMotionControl();
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.35 });

  // Heavy, silky slow-motion spring tracking normalized scroll progress (0 -> 1)
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 22,
    damping: 28,
    mass: 1.6,
    restDelta: 0.0003,
  });

  // Orb 1: Sapphire Blue + Ice Cyan (Slow scroll drift)
  const orb1X = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ['-10%', '16%', '50%', '20%', '-6%']);
  const orb1Y = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ['-10%', '6%', '-6%', '16%', '4%']);
  const orb1Scale = useTransform(smoothProgress, [0, 0.35, 0.7, 1], [1, 1.2, 0.94, 1.14]);
  const orb1Rotate = useTransform(smoothProgress, [0, 1], [0, 75]);

  // Orb 2: Royal Violet + Lavender Orchid
  const orb2X = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ['60%', '42%', '10%', '46%', '62%']);
  const orb2Y = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ['10%', '34%', '20%', '42%', '16%']);
  const orb2Scale = useTransform(smoothProgress, [0, 0.5, 1], [1.05, 1.25, 0.98]);
  const orb2Rotate = useTransform(smoothProgress, [0, 1], [0, -85]);

  // Orb 3: Warm Rose-Coral + Champagne Peach-Gold
  const orb3X = useTransform(smoothProgress, [0, 0.3, 0.6, 1], ['22%', '-6%', '32%', '14%']);
  const orb3Y = useTransform(smoothProgress, [0, 0.3, 0.6, 1], ['56%', '40%', '60%', '28%']);
  const orb3Scale = useTransform(smoothProgress, [0, 0.45, 0.85, 1], [0.92, 1.16, 1.24, 1]);

  // Section-aligned color palette crossfades
  const sapphirePhaseOpacity = useTransform(smoothProgress, [0, 0.3, 0.6], [0.85, 0.68, 0.42]);
  const violetPhaseOpacity = useTransform(smoothProgress, [0.15, 0.45, 0.75, 1], [0.35, 0.82, 0.72, 0.45]);
  const roseGoldPhaseOpacity = useTransform(smoothProgress, [0.25, 0.6, 0.88, 1], [0.28, 0.78, 0.68, 0.52]);

  // Flowing SVG wave ribbons gliding slowly with scroll
  const wave1Y = useTransform(smoothProgress, [0, 1], ['0%', '-14%']);
  const wave1X = useTransform(smoothProgress, [0, 1], ['0%', '-7%']);
  const wave2Y = useTransform(smoothProgress, [0, 1], ['4%', '-18%']);
  const wave2X = useTransform(smoothProgress, [0, 1], ['-5%', '5%']);

  // Top scroll progress indicator
  const progressBarScaleX = useSpring(scrollYProgress, { stiffness: 70, damping: 28 });

  // Cursor-following subtle luminescence
  useEffect(() => {
    if (isMotionPaused) return;
    const handlePointerMove = (e) => {
      pointerRef.current.x = e.clientX / window.innerWidth;
      pointerRef.current.y = e.clientY / window.innerHeight;
      document.documentElement.style.setProperty('--pointer-x', `${(pointerRef.current.x * 100).toFixed(2)}%`);
      document.documentElement.style.setProperty('--pointer-y', `${(pointerRef.current.y * 100).toFixed(2)}%`);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isMotionPaused]);

  // Slow-motion ambient shimmer particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const palette = [
      'rgba(79, 70, 229, 0.22)',  // indigo-600
      'rgba(124, 58, 237, 0.20)', // violet-600
      'rgba(14, 165, 233, 0.20)', // sky-500
      'rgba(244, 63, 94, 0.16)',  // rose-500
      'rgba(245, 158, 11, 0.16)', // amber-500
    ];

    const particleCount = width < 768 ? 18 : 34;
    const particles = Array.from({ length: particleCount }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.6 + Math.random() * 3.2,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -0.06 - Math.random() * 0.14,
      phase: Math.random() * Math.PI * 2,
      color: palette[index % palette.length],
    }));

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    };

    if (isMotionPaused) {
      drawStaticFrame();
      return () => window.removeEventListener('resize', handleResize);
    }

    let lastScrollY = window.scrollY;
    const render = (time) => {
      const currentScrollY = window.scrollY;
      const scrollDelta = (currentScrollY - lastScrollY) * 0.05;
      lastScrollY = currentScrollY;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(time * 0.00032 + p.phase) * 0.08;
        p.y += p.vy - scrollDelta * 0.25;

        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const pulse = 0.78 + Math.sin(time * 0.0009 + p.phase) * 0.22;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * pulse, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMotionPaused]);

  return (
    <>
      {/* Top Scroll Progress Accent Ribbon */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-indigo-600 via-violet-500 to-rose-400"
        style={{ scaleX: progressBarScaleX }}
      />

      {/* Fixed Slow-Motion Multi-Layer Color Mesh & Wave Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f8f7fc]"
      >
        {/* Subtle Dot Matrix Texture */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(79, 70, 229, 0.09) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Cursor-Following Soft Violet/Sky Luminescence */}
        {!isMotionPaused && (
          <div
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              background:
                'radial-gradient(680px circle at var(--pointer-x, 50%) var(--pointer-y, 35%), rgba(139, 92, 246, 0.14), rgba(56, 189, 248, 0.08) 45%, transparent 72%)',
            }}
          />
        )}

        {/* Phase 1 Dominant Mesh Orb: Sapphire Blue + Ice Cyan + Sky */}
        <motion.div
          style={{
            x: isMotionPaused ? '-6%' : orb1X,
            y: isMotionPaused ? '-8%' : orb1Y,
            scale: isMotionPaused ? 1 : orb1Scale,
            rotate: isMotionPaused ? 0 : orb1Rotate,
            opacity: sapphirePhaseOpacity,
          }}
          className="absolute -top-24 -left-24 h-[38rem] w-[38rem] rounded-full mix-blend-multiply blur-[90px] will-change-transform md:h-[52rem] md:w-[52rem]"
        >
          <motion.div
            animate={isMotionPaused ? {} : { scale: [1, 1.07, 1], rotate: [0, 12, 0] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full rounded-full bg-gradient-to-br from-blue-300/80 via-cyan-200/75 to-indigo-200/80"
          />
        </motion.div>

        {/* Phase 2 Dominant Mesh Orb: Royal Violet + Orchid + Periwinkle */}
        <motion.div
          style={{
            x: isMotionPaused ? '54%' : orb2X,
            y: isMotionPaused ? '15%' : orb2Y,
            scale: isMotionPaused ? 1 : orb2Scale,
            rotate: isMotionPaused ? 0 : orb2Rotate,
            opacity: violetPhaseOpacity,
          }}
          className="absolute top-0 left-0 h-[34rem] w-[34rem] rounded-full mix-blend-multiply blur-[100px] will-change-transform md:h-[48rem] md:w-[48rem]"
        >
          <motion.div
            animate={isMotionPaused ? {} : { scale: [1.04, 0.96, 1.04], rotate: [0, -14, 0] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full rounded-full bg-gradient-to-tr from-violet-300/85 via-fuchsia-200/70 to-indigo-200/75"
          />
        </motion.div>

        {/* Phase 3 Dominant Mesh Orb: Warm Rose-Coral + Champagne Gold */}
        <motion.div
          style={{
            x: isMotionPaused ? '20%' : orb3X,
            y: isMotionPaused ? '50%' : orb3Y,
            scale: isMotionPaused ? 1 : orb3Scale,
            opacity: roseGoldPhaseOpacity,
          }}
          className="absolute top-0 left-0 h-[32rem] w-[32rem] rounded-full mix-blend-multiply blur-[100px] will-change-transform md:h-[44rem] md:w-[44rem]"
        >
          <motion.div
            animate={isMotionPaused ? {} : { scale: [0.98, 1.08, 0.98] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full rounded-full bg-gradient-to-bl from-rose-200/80 via-amber-200/75 to-orange-100/75"
          />
        </motion.div>

        {/* Ambient Slow-Breathing Bottom Highlight: Seafoam + Sky + Lilac */}
        <motion.div
          animate={
            isMotionPaused
              ? {}
              : {
                  scale: [1, 1.1, 1],
                  opacity: [0.45, 0.65, 0.45],
                }
          }
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 right-[-10%] h-[30rem] w-[30rem] rounded-full bg-gradient-to-tl from-teal-200/70 via-sky-200/70 to-violet-200/70 mix-blend-multiply blur-[95px] md:h-[42rem] md:w-[42rem]"
        />

        {/* Slow-Motion Scroll-Synchronized Flowing Ribbon Waves */}
        <motion.svg
          style={{ y: isMotionPaused ? 0 : wave1Y, x: isMotionPaused ? 0 : wave1X }}
          viewBox="0 0 1440 700"
          fill="none"
          className="absolute top-[8%] left-[-10%] w-[125%] max-w-none opacity-45 will-change-transform"
        >
          <defs>
            <linearGradient id="ribbonGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            d="M-60 320C180 180 420 460 720 310C1020 160 1240 390 1510 240"
            stroke="url(#ribbonGrad1)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M-40 365C220 230 460 500 760 350C1060 200 1280 430 1530 285"
            stroke="url(#ribbonGrad1)"
            strokeWidth="1.5"
            strokeDasharray="8 10"
          />
        </motion.svg>

        <motion.svg
          style={{ y: isMotionPaused ? 0 : wave2Y, x: isMotionPaused ? 0 : wave2X }}
          viewBox="0 0 1440 700"
          fill="none"
          className="absolute bottom-[-8%] left-[-8%] w-[122%] max-w-none opacity-40 will-change-transform"
        >
          <defs>
            <linearGradient id="ribbonGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            d="M-80 420C210 270 490 540 810 380C1120 225 1300 460 1540 320"
            stroke="url(#ribbonGrad2)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Slow-Motion Shimmering Particles Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
    </>
  );
}
