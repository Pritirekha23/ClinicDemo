import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useMotionControl } from '../context/MotionControlContext';

/**
 * AnimatedDentalBackground
 * ------------------------
 * A multi-layered, scroll-synchronized & cursor-responsive living background.
 *
 * How it moves in sync with text:
 * - Uses Framer Motion's `useScroll` + `useSpring` to track normalized page progress (0 -> 1).
 * - Four large blended color-mesh orbs smoothly shift position, scale, rotation, and
 *   multi-hue opacity layers as you scroll through each section (Teal/Cyan -> Sage/Amber ->
 *   Aqua/Lavender/Rose -> Emerald/Sky -> Luminous Mint/Gold).
 * - Two flowing SVG wave ribbons translate and breathe in harmony with scroll velocity.
 * - Subtle canvas shimmer particles float gently across the viewport (paused automatically
 *   when `isMotionPaused` or `prefers-reduced-motion` is active).
 */
export default function AnimatedDentalBackground() {
  const { isMotionPaused } = useMotionControl();
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.35 });

  // Normalized scroll progress (0 at top, 1 at bottom) smoothed by a spring
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 22,
    restDelta: 0.0005,
  });

  // Scroll-linked transforms for Orb 1 (Primary Clinical Teal -> Emerald -> Sky)
  const orb1X = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ['-8%', '18%', '55%', '22%', '-5%']);
  const orb1Y = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ['-10%', '8%', '-4%', '18%', '6%']);
  const orb1Scale = useTransform(smoothProgress, [0, 0.35, 0.7, 1], [1, 1.18, 0.94, 1.12]);
  const orb1Rotate = useTransform(smoothProgress, [0, 1], [0, 95]);

  // Scroll-linked transforms for Orb 2 (Ocean Aqua -> Lavender -> Rose Pearl)
  const orb2X = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ['62%', '45%', '8%', '48%', '65%']);
  const orb2Y = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ['12%', '36%', '22%', '45%', '18%']);
  const orb2Scale = useTransform(smoothProgress, [0, 0.5, 1], [1.05, 1.24, 0.98]);
  const orb2Rotate = useTransform(smoothProgress, [0, 1], [0, -110]);

  // Scroll-linked transforms for Orb 3 (Warm Champagne / Amber / Peach Glow)
  const orb3X = useTransform(smoothProgress, [0, 0.3, 0.6, 1], ['25%', '-6%', '34%', '16%']);
  const orb3Y = useTransform(smoothProgress, [0, 0.3, 0.6, 1], ['58%', '42%', '62%', '30%']);
  const orb3Scale = useTransform(smoothProgress, [0, 0.45, 0.85, 1], [0.9, 1.15, 1.22, 1]);

  // Color palette crossfades aligned to sections so background hues evolve with text
  const tealPhaseOpacity = useTransform(smoothProgress, [0, 0.3, 0.55], [0.85, 0.65, 0.35]);
  const lavenderPhaseOpacity = useTransform(smoothProgress, [0.18, 0.45, 0.72, 0.95], [0.15, 0.75, 0.65, 0.25]);
  const warmSunsetPhaseOpacity = useTransform(smoothProgress, [0.35, 0.65, 0.9, 1], [0.2, 0.72, 0.6, 0.45]);

  // Flowing SVG wave ribbons that glide horizontally/vertically as text scrolls
  const wave1Y = useTransform(smoothProgress, [0, 1], ['0%', '-16%']);
  const wave1X = useTransform(smoothProgress, [0, 1], ['0%', '-8%']);
  const wave2Y = useTransform(smoothProgress, [0, 1], ['4%', '-22%']);
  const wave2X = useTransform(smoothProgress, [0, 1], ['-6%', '6%']);

  // Top progress ribbon scale
  const progressBarScaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  // Pointer parallax tracking (lightweight CSS custom properties, no React re-renders)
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

  // Ambient floating "enamel sparkle" particles on a lightweight GPU-friendly canvas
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
      'rgba(13, 148, 136, 0.22)', // teal-600
      'rgba(14, 165, 233, 0.20)', // sky-500
      'rgba(16, 185, 129, 0.18)', // emerald-500
      'rgba(139, 92, 246, 0.14)', // violet-500
      'rgba(245, 158, 11, 0.16)', // amber-500
    ];

    const particleCount = width < 768 ? 18 : 34;
    const particles = Array.from({ length: particleCount }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.5 + Math.random() * 3.2,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.35,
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
      const scrollDelta = (currentScrollY - lastScrollY) * 0.12;
      lastScrollY = currentScrollY;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(time * 0.0008 + p.phase) * 0.18;
        p.y += p.vy - scrollDelta * 0.35;

        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const pulse = 0.75 + Math.sin(time * 0.002 + p.phase) * 0.25;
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
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-teal-500 via-sky-500 to-amber-400"
        style={{ scaleX: progressBarScaleX }}
      />

      {/* Fixed Living Multi-Layer Color Mesh & Wave Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f7fbfb]"
      >
        {/* Subtle Clinical Grid Texture */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(13, 148, 136, 0.09) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Cursor-Following Soft Luminescence */}
        {!isMotionPaused && (
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{
              background:
                'radial-gradient(650px circle at var(--pointer-x, 50%) var(--pointer-y, 35%), rgba(45, 212, 191, 0.14), rgba(56, 189, 248, 0.06) 45%, transparent 72%)',
            }}
          />
        )}

        {/* Phase 1 Dominant Mesh Orb: Teal + Mint + Sky (Scroll-driven) */}
        <motion.div
          style={{
            x: isMotionPaused ? '-5%' : orb1X,
            y: isMotionPaused ? '-8%' : orb1Y,
            scale: isMotionPaused ? 1 : orb1Scale,
            rotate: isMotionPaused ? 0 : orb1Rotate,
            opacity: tealPhaseOpacity,
          }}
          className="absolute -top-24 -left-24 h-[38rem] w-[38rem] rounded-full mix-blend-multiply blur-[85px] will-change-transform md:h-[52rem] md:w-[52rem]"
        >
          <div className="h-full w-full rounded-full bg-gradient-to-br from-teal-200/80 via-cyan-200/70 to-emerald-100/80" />
        </motion.div>

        {/* Phase 2 Dominant Mesh Orb: Aqua + Soft Lavender + Periwinkle */}
        <motion.div
          style={{
            x: isMotionPaused ? '55%' : orb2X,
            y: isMotionPaused ? '15%' : orb2Y,
            scale: isMotionPaused ? 1 : orb2Scale,
            rotate: isMotionPaused ? 0 : orb2Rotate,
            opacity: lavenderPhaseOpacity,
          }}
          className="absolute top-0 left-0 h-[34rem] w-[34rem] rounded-full mix-blend-multiply blur-[95px] will-change-transform md:h-[48rem] md:w-[48rem]"
        >
          <div className="h-full w-full rounded-full bg-gradient-to-tr from-sky-200/85 via-indigo-200/70 to-teal-100/75" />
        </motion.div>

        {/* Phase 3 Dominant Mesh Orb: Warm Champagne + Rose Quartz + Soft Coral */}
        <motion.div
          style={{
            x: isMotionPaused ? '20%' : orb3X,
            y: isMotionPaused ? '50%' : orb3Y,
            scale: isMotionPaused ? 1 : orb3Scale,
            opacity: warmSunsetPhaseOpacity,
          }}
          className="absolute top-0 left-0 h-[32rem] w-[32rem] rounded-full mix-blend-multiply blur-[95px] will-change-transform md:h-[44rem] md:w-[44rem]"
        >
          <div className="h-full w-full rounded-full bg-gradient-to-bl from-amber-200/70 via-rose-100/75 to-teal-100/70" />
        </motion.div>

        {/* Ambient Breathing Secondary Highlight (Always keeps bottom-right balanced) */}
        <motion.div
          animate={
            isMotionPaused
              ? {}
              : {
                  scale: [1, 1.09, 1],
                  opacity: [0.42, 0.62, 0.42],
                }
          }
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 right-[-10%] h-[30rem] w-[30rem] rounded-full bg-gradient-to-tl from-emerald-200/70 via-cyan-100/65 to-amber-100/60 mix-blend-multiply blur-[90px] md:h-[42rem] md:w-[42rem]"
        />

        {/* Scroll-Synchronized Flowing Ribbon Waves */}
        <motion.svg
          style={{ y: isMotionPaused ? 0 : wave1Y, x: isMotionPaused ? 0 : wave1X }}
          viewBox="0 0 1440 700"
          fill="none"
          className="absolute top-[8%] left-[-10%] w-[125%] max-w-none opacity-45 will-change-transform"
        >
          <defs>
            <linearGradient id="ribbonGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0d9488" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.14" />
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
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#14b8a6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <path
            d="M-80 420C210 270 490 540 810 380C1120 225 1300 460 1540 320"
            stroke="url(#ribbonGrad2)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Subtle Shimmering Particles Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
    </>
  );
}
