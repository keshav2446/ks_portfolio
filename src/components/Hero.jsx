import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import {
  Terminal,
  ShieldCheck,
  Download,
  ArrowRight,
  Cpu,
  Network,
  Lock,
  Menu,
  X,
  RotateCcw,
  Activity,
  ChevronRight,
} from 'lucide-react';

const ROLES = [
  'Network Engineer (CCNA)',
  'Pursuing CCNP Enterprise',
  'Full-Stack MERN Developer',
  'Future Cloud Security Architect',
];

const NAV_LINKS = [
  { label: 'Architecture', href: '#architecture' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const CLI_COMMAND = '> show status --keshav';

const CLI_OUTPUT_LINES = [
  {
    key: 'CCNA 200-301',
    dots: '.......',
    status: '[COMPLETED]',
    tone: 'emerald',
  },
  {
    key: 'CCNP Enterprise',
    dots: '....',
    status: '[IN PROGRESS]',
    tone: 'cyan',
  },
  {
    key: 'MERN Stack',
    dots: '.........',
    status: '[PRODUCTION READY]',
    tone: 'emerald',
  },
  {
    key: 'Next Target',
    dots: '........',
    status: '[CCIE Security & AWS]',
    tone: 'amber',
  },
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&/_<>';

/**
 * Hacker Scramble + Glitch Reveal Heading
 */
function ScrambleGlitchHeading({ text }) {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);

  const triggerScramble = useCallback(() => {
    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return text[index];
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join('')
      );

      iteration += 0.45;
      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
        setDisplayText(text);
      }
    }, 28);
  }, [text]);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      triggerScramble();
    }, 180);

    return () => {
      clearTimeout(startTimeout);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [triggerScramble]);

  return (
    <h1
      onMouseEnter={triggerScramble}
      className="font-display text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.03] select-none cursor-default"
    >
      <span
        data-text={displayText}
        className="cyber-glitch-wrapper bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(0,240,255,0.18)]"
      >
        {displayText}
      </span>
    </h1>
  );
}

/**
 * Magnetic Wrapper for CTAs
 */
function MagneticWrapper({ children, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.22);
    y.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive 3D Tilt Terminal Card with Auto-Typing CLI
 */
function InteractiveTerminalCard() {
  const cardRef = useRef(null);
  const [typedCommand, setTypedCommand] = useState('');
  const [visibleLines, setVisibleLines] = useState(0);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [runCycle, setRunCycle] = useState(0);

  // 3D Tilt Motion Values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), {
    stiffness: 220,
    damping: 22,
  });

  const glareX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(mouseY, [0, 1], ['0%', '100%']);
  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX} ${glareY}, rgba(0, 240, 255, 0.14), transparent 70%)`;

  const handleCardMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Auto-typing realistic CLI sequence
  useEffect(() => {
    let isCancelled = false;
    setTypedCommand('');
    setVisibleLines(0);
    setIsTypingComplete(false);

    const timeouts = [];

    // Step 1: Type the CLI command character by character
    for (let i = 1; i <= CLI_COMMAND.length; i++) {
      const t = setTimeout(() => {
        if (!isCancelled) {
          setTypedCommand(CLI_COMMAND.slice(0, i));
        }
      }, 320 + i * 48);
      timeouts.push(t);
    }

    const commandEndDelay = 320 + CLI_COMMAND.length * 48 + 300;

    // Step 2: Stream each output line
    CLI_OUTPUT_LINES.forEach((_, idx) => {
      const t = setTimeout(() => {
        if (!isCancelled) {
          setVisibleLines(idx + 1);
          if (idx === CLI_OUTPUT_LINES.length - 1) {
            setIsTypingComplete(true);
          }
        }
      }, commandEndDelay + idx * 360);
      timeouts.push(t);
    });

    return () => {
      isCancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [runCycle]);

  const getToneClasses = (tone) => {
    if (tone === 'emerald') {
      return 'text-[#10B981] drop-shadow-[0_0_8px_rgba(16,185,129,0.35)]';
    }
    if (tone === 'cyan') {
      return 'text-[#00F0FF] drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]';
    }
    return 'text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]';
  };

  return (
    <div style={{ perspective: 1200 }} className="w-full max-w-[540px] mx-auto lg:ml-auto">
      <motion.div
        ref={cardRef}
        onMouseMove={handleCardMouseMove}
        onMouseLeave={handleCardMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-2xl border border-white/10 bg-[#0A0B10]/85 backdrop-blur-2xl shadow-[0_25px_80px_-20px_rgba(0,0,0,0.9),0_0_40px_-15px_rgba(0,240,255,0.18)] overflow-hidden"
      >
        {/* Dynamic Cursor Glare Layer */}
        <motion.div
          style={{ background: glareBackground }}
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Top Highlight Edge */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/60 to-transparent" />

        {/* Terminal Window Header */}
        <div className="relative z-20 flex items-center justify-between px-4 py-3.5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500/80 border border-rose-400/50" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80 border border-amber-300/50" />
            <span className="h-3 w-3 rounded-full bg-[#10B981]/90 border border-emerald-300/50" />
          </div>

          <div className="flex items-center gap-2 font-mono-code text-xs text-slate-400">
            <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span>keshav@netdevops:~</span>
          </div>

          <button
            type="button"
            onClick={() => setRunCycle((prev) => prev + 1)}
            title="Replay CLI diagnostic"
            className="flex items-center gap-1 rounded-md px-2 py-1 font-mono-code text-[11px] text-slate-400 hover:text-[#00F0FF] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Re-run</span>
          </button>
        </div>

        {/* Terminal Body */}
        <div className="relative z-20 p-5 sm:p-6 font-mono-code text-xs sm:text-[13px] leading-relaxed min-h-[285px] flex flex-col justify-between">
          <div className="space-y-4">
            {/* System Banner */}
            <div className="flex items-center justify-between text-[11px] text-slate-500 border-b border-white/5 pb-2.5">
              <span>NETDEVOPS_OS v4.2 // SECURE SHELL</span>
              <span className="text-[#10B981] flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                SSH-2.0
              </span>
            </div>

            {/* Typed Command */}
            <div className="flex items-center text-slate-100 font-semibold tracking-wide">
              <span className="text-[#00F0FF] mr-1.5">{typedCommand}</span>
              {!isTypingComplete && (
                <span className="inline-block w-2 h-4 bg-[#00F0FF] animate-pulse" />
              )}
            </div>

            {/* Streamed Output Lines */}
            <div className="space-y-2.5 pt-1">
              {CLI_OUTPUT_LINES.slice(0, visibleLines).map((line) => (
                <motion.div
                  key={`${runCycle}-${line.key}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center justify-between gap-2 whitespace-nowrap overflow-x-auto"
                >
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    <span className="text-slate-200">{line.key}</span>
                    <span className="text-slate-600 select-none hidden sm:inline">
                      {line.dots}
                    </span>
                  </div>
                  <span className={`font-semibold ${getToneClasses(line.tone)}`}>
                    {line.status}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Ready Prompt after completion */}
            {isTypingComplete && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="pt-3 text-slate-400 flex items-center gap-2"
              >
                <span className="text-[#10B981]">keshav@core-rtr#</span>
                <span className="text-slate-500 text-xs">
                  ready for deployment
                </span>
                <span className="inline-block w-2 h-4 bg-[#10B981] animate-pulse" />
              </motion.div>
            )}
          </div>

          {/* Terminal Telemetry Footer */}
          <div className="mt-6 pt-3.5 border-t border-white/10 grid grid-cols-3 gap-2 text-[10px] sm:text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>BGP: ESTAB</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center">
              <Lock className="w-3.5 h-3.5 text-[#10B981]" />
              <span>ZERO-TRUST</span>
            </div>
            <div className="flex items-center gap-1.5 justify-end">
              <Activity className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>99.99% UP</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Main Hero Component (Module 1)
 */
export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Zero-rerender Cursor Spotlight
  const spotlightX = useMotionValue(-500);
  const spotlightY = useMotionValue(-500);

  const smoothSpotlightX = useSpring(spotlightX, {
    stiffness: 180,
    damping: 30,
  });
  const smoothSpotlightY = useSpring(spotlightY, {
    stiffness: 180,
    damping: 30,
  });

  const spotlightBackground = useMotionTemplate`radial-gradient(620px circle at ${smoothSpotlightX}px ${smoothSpotlightY}px, rgba(0, 240, 255, 0.11), rgba(16, 185, 129, 0.04) 38%, transparent 72%)`;

  const handleSectionMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
  };

  // Cycle Role Titles smoothly
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const resumeHref = `${import.meta.env.BASE_URL}Keshav_Singh_Resume.pdf`;

  return (
    <section
      onMouseMove={handleSectionMouseMove}
      className="relative min-h-screen w-full bg-[#050507] text-slate-100 overflow-hidden flex flex-col justify-between"
    >
      {/* Background Cyber Grid */}
      <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-90" />

      {/* Subtle Ambient Corner Glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-[#00F0FF]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-[#10B981]/10 blur-[130px]" />

      {/* 60fps Radial Cursor Spotlight */}
      <motion.div
        style={{ background: spotlightBackground }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* Vignette Fade at Bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050507] to-transparent z-10" />

      {/* ================= TOP FLOATING GLASS NAVBAR ================= */}
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6">
        <nav className="max-w-7xl mx-auto rounded-2xl border border-white/10 bg-[#0A0B10]/70 backdrop-blur-xl px-4 sm:px-6 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
          <div className="flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <a
              href="#"
              className="flex items-center gap-2.5 group focus:outline-none"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF] group-hover:shadow-[0_0_16px_rgba(0,240,255,0.45)] transition-all">
                <Cpu className="w-4 h-4" />
              </span>
              <span className="font-mono-code text-sm sm:text-base font-bold tracking-wider text-white">
                KS <span className="text-[#00F0FF]">//</span> NETDEVOPS
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors rounded-lg hover:bg-white/[0.05]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Live Status Badge + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3.5 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span className="font-mono-code text-[11px] font-semibold tracking-wider text-[#10B981]">
                  CCNA CERTIFIED • OPEN TO WORK
                </span>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                className="md:hidden inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="md:hidden overflow-hidden border-t border-white/10 mt-3 pt-3"
              >
                <div className="flex flex-col gap-1 pb-2">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                  <div className="mt-2 flex items-center gap-2 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
                    <span className="font-mono-code text-[11px] font-semibold text-[#10B981]">
                      CCNA CERTIFIED • OPEN TO WORK
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      {/* ================= MAIN HERO CONTENT ================= */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 pt-32 pb-16 lg:pt-36 lg:pb-24 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* LEFT COLUMN: Typography, Role Cycling & Magnetic CTAs */}
          <div className="lg:col-span-7 space-y-7">
            {/* Top Micro Tag */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/[0.06] px-4 py-1.5 backdrop-blur-md"
            >
              <ShieldCheck className="w-4 h-4 text-[#00F0FF]" />
              <span className="font-mono-code text-xs font-medium tracking-wide text-[#00F0FF]">
                NETDEVOPS & NETWORK SECURITY ENGINEER
              </span>
            </motion.div>

            {/* Massive Glitch Heading */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="space-y-3"
            >
              <ScrambleGlitchHeading text="KESHAV SINGH" />

              {/* Smoothly Cycling Role Title */}
              <div className="h-9 sm:h-10 flex items-center overflow-hidden">
                <span className="font-mono-code text-sm sm:text-base text-slate-500 mr-2.5">
                  //
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono-code text-base sm:text-xl font-semibold bg-gradient-to-r from-[#00F0FF] to-[#10B981] bg-clip-text text-transparent"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Concise Bio / Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="max-w-xl text-sm sm:text-base text-slate-400 leading-relaxed"
            >
              Bridging resilient enterprise networking with full-stack software
              engineering.{' '}
              <span className="text-slate-200 font-medium">
                CCNA (200-301) Certified
              </span>{' '}
              and advancing through{' '}
              <span className="text-slate-200 font-medium">
                CCNP Enterprise
              </span>
              , with a security roadmap spanning{' '}
              <span className="text-[#00F0FF]/90">
                CCIE Security, AWS Cloud Security, Palo Alto & FortiGate
              </span>
              .
            </motion.p>

            {/* Magnetic Glowing CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              {/* Primary Button: Glowing Border Beam + Magnetic Hover */}
              <MagneticWrapper>
                <a
                  href="#architecture"
                  className="group relative inline-flex items-center justify-center rounded-xl p-[1.5px] overflow-hidden focus:outline-none shadow-[0_0_28px_-6px_rgba(0,240,255,0.45)] hover:shadow-[0_0_38px_-4px_rgba(0,240,255,0.7)] transition-shadow"
                >
                  {/* Animated Conic Border Beam */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-[-150%] animate-border-beam bg-[conic-gradient(from_90deg_at_50%_50%,#050507_0%,#00F0FF_25%,#10B981_50%,#050507_75%,#00F0FF_100%)]"
                  />
                  {/* Inner Button Surface */}
                  <span className="relative inline-flex items-center gap-2.5 rounded-[10.5px] bg-[#08090E] px-6 py-3.5 text-sm font-semibold text-white transition-colors group-hover:bg-[#0B0E16]">
                    <span>Explore Architecture</span>
                    <ArrowRight className="w-4 h-4 text-[#00F0FF] transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </a>
              </MagneticWrapper>

              {/* Secondary Button: Glassmorphic + Micro-Animation */}
              <MagneticWrapper>
                <a
                  href={resumeHref}
                  download="Keshav_Singh_Resume.pdf"
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-[#10B981]/50 hover:bg-[#10B981]/10 hover:text-white"
                >
                  <Download className="w-4 h-4 text-[#10B981] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Credibility & Experience Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-mono-code text-slate-400"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                <span>
                  Ex-MERN Intern @{' '}
                  <strong className="text-slate-200 font-semibold">
                    GeeksforGeeks
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
                <span>
                  Ex-Web Dev Intern @{' '}
                  <strong className="text-slate-200 font-semibold">
                    Zidio Development
                  </strong>
                </span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Interactive 3D Tilt Terminal Card */}
          <div className="lg:col-span-5">
            <InteractiveTerminalCard />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative z-20 pb-6 flex justify-center"
      >
        <a
          href="#architecture"
          className="flex flex-col items-center gap-2 text-slate-500 hover:text-[#00F0FF] transition-colors"
        >
          <span className="font-mono-code text-[10px] tracking-[0.25em] uppercase">
            Scroll to Inspect
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="h-6 w-[1px] bg-gradient-to-b from-[#00F0FF] to-transparent"
          />
        </a>
      </motion.div>
    </section>
  );
}