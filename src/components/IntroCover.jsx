import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Terminal,
  Code2,
  ShieldCheck,
  Network,
  CornerDownLeft,
  RotateCcw,
  Monitor,
  Sparkles,
} from 'lucide-react';

const FLOATING_BADGES = [
  {
    id: 'keshav',
    label: 'KESHAV SINGH',
    icon: null,
    className: 'top-[18%] left-[6%] md:left-[15%] border-cyan-400/50 text-white',
    appearAt: 900,
  },
  {
    id: 'ccna-ccnp',
    label: 'CCNA • CCNP',
    icon: ShieldCheck,
    className:
      'bottom-[33%] left-[6%] md:left-[15%] border-emerald-400/45 text-emerald-300',
    appearAt: 1150,
  },
  {
    id: 'mern',
    label: '</> MERN STACK',
    icon: Code2,
    className:
      'top-[24%] right-[6%] md:right-[15%] border-cyan-400/45 text-cyan-300',
    appearAt: 1400,
  },
  {
    id: 'netdevops',
    label: 'NETDEVOPS',
    icon: Network,
    className:
      'bottom-[29%] right-[6%] md:right-[15%] border-cyan-400/45 text-cyan-200',
    appearAt: 1650,
  },
];

export default function IntroCover({ onLaunchComplete }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  // 'standing' -> 'sitting' -> 'diving'
  const [phase, setPhase] = useState('standing');
  const [unlockedBadges, setUnlockedBadges] = useState({});
  const [bootPercent, setBootPercent] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [imgReady, setImgReady] = useState(false);

  // Subtle 3D Parallax on Stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 130, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 130, damping: 22 });
  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const avatarSrc = `${import.meta.env.BASE_URL}character.png`;

  const handleStageMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Choreographed Intro Timeline:
  // 0ms - 2050ms: Standing & pixel assembly
  // 2050ms+: Sitting down at computer desk
  useEffect(() => {
    setPhase('standing');
    setUnlockedBadges({});
    setBootPercent(0);

    const timers = [];
    const startTime = performance.now();
    const totalBootMs = 2300;

    let rafId;
    const updateProgress = (now) => {
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / totalBootMs, 1);
      const eased = 1 - Math.pow(1 - raw, 3);
      setBootPercent(Math.round(eased * 100));
      if (raw < 1) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };
    rafId = requestAnimationFrame(updateProgress);

    FLOATING_BADGES.forEach((badge) => {
      timers.push(
        setTimeout(() => {
          setUnlockedBadges((prev) => ({ ...prev, [badge.id]: true }));
        }, badge.appearAt)
      );
    });

    timers.push(
      setTimeout(() => {
        setPhase((prev) => (prev === 'standing' ? 'sitting' : prev));
      }, 2050)
    );

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach(clearTimeout);
    };
  }, [replayKey]);

  // High-FPS Pixel Wave Assembly onto Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 280;
    const height = 330;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = avatarSrc;

    let voxels = [];
    let start = null;
    const duration = 1700;

    img.onload = () => {
      setImgReady(true);
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext('2d');

      const scale = Math.min(width / img.width, height / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const ox = (width - drawW) / 2;
      const oy = (height - drawH) / 2;

      offCtx.drawImage(img, ox, oy, drawW, drawH);
      const pixels = offCtx.getImageData(0, 0, width, height).data;

      const step = 4;
      voxels = [];

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const idx = (y * width + x) * 4;
          const r = pixels[idx];
          const g = pixels[idx + 1];
          const b = pixels[idx + 2];
          const a = pixels[idx + 3];

          if (a > 40 && r + g + b > 26) {
            const wave = (x / width + (1 - y / height)) * 0.5;
            const angle = Math.random() * Math.PI * 2;
            const dist = 36 + Math.random() * 75;

            voxels.push({
              tx: x,
              ty: y,
              sx: x + Math.cos(angle) * dist,
              sy: y + Math.sin(angle) * dist,
              color: `rgba(${r},${g},${b},${a / 255})`,
              delay: wave * 0.42 + Math.random() * 0.1,
            });
          }
        }
      }

      const drawFrame = (now) => {
        if (!start) start = now;
        const elapsed = now - start;
        const t = Math.min(elapsed / duration, 1);

        ctx.clearRect(0, 0, width, height);

        if (t >= 1) {
          ctx.drawImage(img, ox, oy, drawW, drawH);
          return;
        }

        for (let i = 0; i < voxels.length; i++) {
          const v = voxels[i];
          const lt = Math.max(0, Math.min((t - v.delay) / (1 - v.delay), 1));
          const ease = 1 - Math.pow(1 - lt, 5);

          const cx = v.sx + (v.tx - v.sx) * ease;
          const cy = v.sy + (v.ty - v.sy) * ease;
          const size = step * (0.4 + 0.6 * ease);

          ctx.fillStyle = lt < 0.35 ? 'rgba(0, 240, 255, 0.85)' : v.color;
          ctx.fillRect(cx, cy, size, size);
        }

        animRef.current = requestAnimationFrame(drawFrame);
      };

      animRef.current = requestAnimationFrame(drawFrame);
    };

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [avatarSrc, replayKey]);

  const triggerEnterDive = useCallback(() => {
    if (phase === 'diving') return;
    setPhase('diving');
    setTimeout(() => {
      onLaunchComplete();
    }, 1050);
  }, [phase, onLaunchComplete]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        triggerEnterDive();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerEnterDive]);

  const isSeated = phase === 'sitting' || phase === 'diving';
  const isDiving = phase === 'diving';

  return (
    <motion.div
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      initial={{ opacity: 1 }}
      animate={{
        opacity: isDiving ? 0 : 1,
      }}
      transition={{
        duration: 0.45,
        delay: isDiving ? 0.65 : 0,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: '1500px' }}
      className="fixed inset-0 z-[100] bg-[#050507] text-white overflow-hidden select-none flex flex-col justify-between"
    >
      {/* 3D Camera Dive Stage Wrapping Entire Scene */}
      <motion.div
        animate={
          isDiving
            ? {
                scale: 2.55,
                rotateX: 16,
                z: 480,
                opacity: 0,
              }
            : {
                scale: 1,
                rotateX: 0,
                z: 0,
                opacity: 1,
              }
        }
        transition={{
          duration: 1.0,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full flex flex-col justify-between"
      >
        {/* 3D Perspective Cyber Floor & Ambient Aura */}
        <div className="cyber-floor-stage opacity-80">
          <div className="cyber-floor-plane" />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 52%, rgba(0, 240, 255, 0.16) 0%, rgba(16, 185, 129, 0.06) 35%, rgba(5, 5, 7, 0.96) 76%)',
          }}
        />

        {/* Dive Flash Pulse */}
        {isDiving && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.45, 0] }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="pointer-events-none fixed inset-0 z-50 bg-gradient-to-tr from-cyan-400/25 via-transparent to-emerald-400/25"
          />
        )}

        {/* Top HUD Bar */}
        <header className="relative z-30 flex items-center justify-between px-5 sm:px-10 pt-5">
          <div className="flex items-center gap-2.5 font-mono text-xs sm:text-sm tracking-widest">
            <Terminal className="w-4 h-4 text-[#00F0FF]" />
            <span className="font-bold text-white">KS</span>
            <span className="text-[#00F0FF] font-bold">//</span>
            <span className="text-slate-300">NETDEVOPS_DESK_3D</span>
          </div>

          <div className="hidden md:flex items-center gap-2 px-3.5 py-1 rounded-full border border-cyan-400/30 bg-[#0A0F1A]/90 font-mono text-[11px] tracking-wider text-cyan-300">
            <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
            <span>
              {phase === 'standing' && 'STAGE 01: MATERIALIZING OPERATOR'}
              {phase === 'sitting' && 'STAGE 02: SEATED AT WORKSTATION'}
              {phase === 'diving' && 'STAGE 03: DIVING INTO MAINFRAME...'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {phase === 'standing' && (
              <button
                type="button"
                onClick={() => setPhase('sitting')}
                className="px-3 py-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 hover:bg-cyan-500/20 font-mono text-[11px] text-cyan-300 transition-colors cursor-pointer"
              >
                SIT AT DESK
              </button>
            )}
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-[#0A0F1A]/85 hover:border-cyan-400/50 font-mono text-[11px] tracking-wider text-slate-300 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3 h-3 text-[#00F0FF]" />
              <span>REPLAY</span>
            </button>
          </div>
        </header>

        {/* Center 3D Workstation Stage: Character + Desk + Glowing Monitor */}
        <div className="relative z-20 flex-1 flex items-center justify-center px-4">
          {/* Floating Identity Badges */}
          {FLOATING_BADGES.map((badge) => {
            const Icon = badge.icon;
            const visible = !!unlockedBadges[badge.id] && !isDiving;
            return (
              <motion.div
                key={`${badge.id}-${replayKey}`}
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={
                  visible
                    ? { opacity: 1, scale: 1, y: [0, -5, 0] }
                    : { opacity: 0, scale: 0.85, y: 10 }
                }
                transition={{
                  opacity: { duration: 0.45 },
                  scale: { duration: 0.45 },
                  y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
                }}
                className={`hidden sm:flex absolute ${badge.className} z-30 px-3.5 py-2 rounded-xl bg-[#090D16]/90 backdrop-blur-md border font-mono text-xs tracking-wider items-center gap-2 shadow-[0_10px_28px_rgba(0,0,0,0.75)]`}
              >
                {Icon && <Icon className="w-3.5 h-3.5 text-[#00F0FF]" />}
                <span className="font-semibold">{badge.label}</span>
              </motion.div>
            );
          })}

          {/* 3D Desk + Character + Monitor Assembly */}
          <motion.div
            style={{
              rotateX: stageRotateX,
              rotateY: stageRotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative w-full max-w-[540px] h-[410px] sm:h-[440px] flex items-end justify-center"
          >
            {/* Glowing Holographic Monitor Behind/Above Desk */}
            <motion.div
              animate={{
                opacity: isSeated ? 1 : 0.5,
                scale: isDiving ? 1.65 : isSeated ? 1.04 : 0.96,
                y: isSeated ? -14 : 0,
              }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              style={{ transform: 'translateZ(20px)' }}
              className="absolute top-6 sm:top-8 w-[280px] sm:w-[340px] h-[165px] sm:h-[190px] rounded-2xl border border-cyan-400/50 bg-gradient-to-b from-[#0C1726]/95 to-[#060911]/95 shadow-[0_0_55px_rgba(0,240,255,0.28)] p-4 flex flex-col justify-between overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-cyan-400/20 pb-2 font-mono text-[10px] text-cyan-300">
                <span className="flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5 text-[#00F0FF]" />
                  MAINFRAME // KESHAV_PORTFOLIO
                </span>
                <span className="text-[#10B981]">● ONLINE</span>
              </div>

              <div className="font-mono text-[11px] space-y-1.5 text-slate-300 my-auto">
                <div className="text-cyan-300">
                  {' > route --target=portfolio.zenisecurity'}
                </div>
                <div className="text-emerald-400">
                  [OK] CCNA Verified • CCNP Enterprise Active
                </div>
                <div className="text-slate-400">
                  [OK] MERN Stack & 3D Doors Ready
                </div>
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] text-cyan-400/80 pt-1 border-t border-white/10">
                <span>PRESS [ENTER] OR CLICK LAUNCH</span>
                <span>10.10.0.1</span>
              </div>
            </motion.div>

            {/* Character: Transitions Smoothly from Standing Pose to Seated Desk Pose */}
            <motion.div
              key={`char-${replayKey}`}
              animate={
                isSeated
                  ? {
                      y: 44,
                      scale: 0.92,
                    }
                  : {
                      y: [0, -5, 0],
                      scale: 1,
                    }
              }
              transition={
                isSeated
                  ? { type: 'spring', stiffness: 120, damping: 18, mass: 0.9 }
                  : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
              }
              style={{ transform: 'translateZ(55px)' }}
              className="relative z-20 mb-14 sm:mb-16 flex items-center justify-center"
            >
              <div className="absolute w-56 h-56 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />
              <canvas
                ref={canvasRef}
                className="relative z-10 w-[235px] h-[275px] sm:w-[280px] sm:h-[330px] object-contain drop-shadow-[0_0_28px_rgba(0,240,255,0.35)]"
              />
              {!imgReady && (
                <div className="absolute font-mono text-xs text-cyan-400 animate-pulse">
                  LOADING CHARACTER...
                </div>
              )}
            </motion.div>

            {/* 3D Perspective Computer Desk Surface */}
            <motion.div
              animate={{
                borderColor: isSeated
                  ? 'rgba(0, 240, 255, 0.65)'
                  : 'rgba(255, 255, 255, 0.16)',
                boxShadow: isSeated
                  ? '0 -10px 45px rgba(0, 240, 255, 0.28), 0 20px 50px rgba(0, 0, 0, 0.9)'
                  : '0 -6px 25px rgba(0, 240, 255, 0.12), 0 20px 50px rgba(0, 0, 0, 0.9)',
              }}
              transition={{ duration: 0.5 }}
              style={{
                transform: 'perspective(900px) rotateX(28deg) translateZ(75px)',
                transformOrigin: 'top center',
              }}
              className="absolute bottom-2 w-[92%] sm:w-[490px] h-20 rounded-2xl border bg-gradient-to-b from-[#111827] to-[#070A10] flex items-center justify-between px-6"
            >
              {/* Glowing Keyboard & Trackpad Strip on Desk */}
              <div className="mx-auto w-44 h-7 rounded-lg border border-cyan-400/35 bg-[#05080F] shadow-[0_0_18px_rgba(0,240,255,0.22)] flex items-center justify-center font-mono text-[10px] tracking-widest text-cyan-300">
                {isSeated ? 'TYPING // READY' : 'WORKSTATION'}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Dock: Status Bar + ENTER / LAUNCH Trigger */}
        <div className="relative z-30 pb-7 px-5 flex flex-col items-center gap-3.5">
          <div className="w-full max-w-xs flex flex-col gap-1.5 bg-[#080C14]/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
            <div className="flex items-center justify-between font-mono text-[11px] tracking-widest">
              <span className="text-slate-400">
                {isSeated ? 'SEATED AT CONSOLE' : 'BOOTING CONSOLE...'}
              </span>
              <span className="text-[#00F0FF] font-semibold">
                {bootPercent}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#10B981] transition-all duration-150 ease-out"
                style={{ width: `${bootPercent}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.button
              type="button"
              onClick={triggerEnterDive}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex items-center gap-3 px-9 py-3.5 rounded-2xl bg-gradient-to-r from-[#00F0FF] to-[#10B981] text-[#050507] font-mono font-extrabold text-sm tracking-[0.2em] shadow-[0_0_40px_rgba(0,240,255,0.45)] hover:shadow-[0_0_60px_rgba(0,240,255,0.75)] transition-shadow cursor-pointer overflow-hidden"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
              <span className="relative z-10">LAUNCH</span>
              <CornerDownLeft className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </motion.button>
          </div>

          <p className="font-mono text-[11px] tracking-wider text-slate-500">
            TIP: PRESS <span className="text-cyan-400 font-semibold">ENTER</span>{' '}
            TO DIVE DIRECTLY INTO THE PORTFOLIO
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}