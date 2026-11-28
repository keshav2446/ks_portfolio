import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useInView,
} from 'framer-motion';
import {
  GraduationCap,
  Code2,
  Network,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Crown,
  Cloud,
  Flame,
  Shield,
  ChevronDown,
  Activity,
  Terminal,
  Server,
  Award,
} from 'lucide-react';

const DEV_CORE = [
  'React.js',
  'Node.js',
  'Express',
  'MongoDB',
  'JavaScript',
  'Core Java',
];

const NETOPS_CORE = [
  'Routing & Switching',
  'OSPF/BGP',
  'VLANs',
  'Network Security',
  'AWS Basic',
];

const FILTER_TABS = [
  { id: 'ALL', label: 'All Modules' },
  { id: 'COMPLETED', label: 'Completed' },
  { id: 'IN_PROGRESS', label: 'In Progress' },
  { id: 'UPCOMING', label: 'Upcoming' },
];

const ROADMAP_MODULES = [
  {
    id: 1,
    code: 'MOD-01',
    title: 'CCNA 200-301',
    track: 'Cisco Core',
    status: 'COMPLETED',
    statusLabel: 'COMPLETED',
    filterGroup: 'COMPLETED',
    progress: 100,
    icon: ShieldCheck,
    description:
      'Cisco Networking fundamentals, Routing & Switching, IP connectivity, and network automation basics.',
    focusAreas: [
      'IPv4/IPv6 Subnetting & Static/OSPF Routing',
      'VLANs, STP, EtherChannel & Layer 2 Security',
      'NAT, ACLs, DHCP, DNS & Automation Intro',
    ],
  },
  {
    id: 2,
    code: 'MOD-02',
    title: 'CCNP Enterprise',
    track: 'Enterprise Infrastructure',
    status: 'IN_PROGRESS',
    statusLabel: 'IN PROGRESS',
    filterGroup: 'IN_PROGRESS',
    progress: 62,
    icon: Network,
    description:
      'Advanced enterprise infrastructure covering ENCOR (350-401) & ENARSI (300-410) routing, architecture, and troubleshooting.',
    focusAreas: [
      'Multi-Area OSPF, EIGRP & Advanced BGP',
      'SD-Access, SD-WAN & Overlay Virtualization',
      'Python / RESTCONF Network Automation',
    ],
  },
  {
    id: 3,
    code: 'MOD-03',
    title: 'CCNA Security',
    track: 'Network Defense',
    status: 'UPCOMING',
    statusLabel: 'UPCOMING',
    filterGroup: 'UPCOMING',
    progress: 0,
    icon: Shield,
    description:
      'Core network security fundamentals, threat mitigation, and hardening enterprise Cisco routers and switches.',
    focusAreas: [
      'AAA, 802.1X & Device Hardening',
      'Site-to-Site IPsec & Remote Access VPNs',
      'Zone-Based Firewalls & IPS Fundamentals',
    ],
  },
  {
    id: 4,
    code: 'MOD-04',
    title: 'CCNP Security',
    track: 'Enterprise Security',
    status: 'UPCOMING',
    statusLabel: 'UPCOMING',
    filterGroup: 'UPCOMING',
    progress: 0,
    icon: Lock,
    description:
      'Deploying, configuring, maintaining, and troubleshooting enterprise Cisco security solutions across perimeter and core.',
    focusAreas: [
      'Cisco Firepower (FTD) & Secure Firewall',
      'Cisco ISE & Zero-Trust Access Control',
      'Web, Email & Cloud Edge Security',
    ],
  },
  {
    id: 5,
    code: 'MOD-05',
    title: 'CCIE Security V6.1',
    track: 'Expert Prestige',
    status: 'TARGET_GOAL',
    statusLabel: 'TARGET GOAL',
    filterGroup: 'UPCOMING',
    progress: 0,
    icon: Crown,
    description:
      'Expert-level advanced network security architecture, end-to-end threat defense, and 8-hour hands-on lab mastery.',
    focusAreas: [
      'Complex Multi-Domain Security Architecture',
      'Advanced Threat Detection & Incident Response',
      'Automated Security Orchestration & Lab Mastery',
    ],
  },
  {
    id: 6,
    code: 'MOD-06',
    title: 'AWS Associate',
    track: 'Cloud Infrastructure',
    status: 'UPCOMING',
    statusLabel: 'UPCOMING',
    filterGroup: 'UPCOMING',
    progress: 0,
    icon: Cloud,
    description:
      'Mastering core AWS cloud infrastructure including EC2, S3, VPC networking, IAM, and managed RDS databases.',
    focusAreas: [
      'VPC Architecture, Subnets, Transit Gateway & Peering',
      'EC2 Auto Scaling, Load Balancing & S3 Storage',
      'IAM Policies, Roles & High-Availability Design',
    ],
  },
  {
    id: 7,
    code: 'MOD-07',
    title: 'AWS Cloud Security',
    track: 'Cloud Security',
    status: 'UPCOMING',
    statusLabel: 'UPCOMING',
    filterGroup: 'UPCOMING',
    progress: 0,
    icon: Server,
    description:
      'Securing cloud environments, Identity & Access Management (IAM), KMS encryption, and automated cloud compliance.',
    focusAreas: [
      'GuardDuty, Security Hub & CloudTrail Telemetry',
      'KMS Key Management & Data Protection',
      'WAF, Shield & Zero-Trust Cloud Perimeters',
    ],
  },
  {
    id: 8,
    code: 'MOD-08',
    title: 'Palo Alto Firewall',
    track: 'Next-Gen Firewall',
    status: 'UPCOMING',
    statusLabel: 'UPCOMING',
    filterGroup: 'UPCOMING',
    progress: 0,
    icon: Flame,
    description:
      'Next-Generation Firewall (NGFW) engineering with PAN-OS, App-ID, User-ID, GlobalProtect VPN, and Panorama management.',
    focusAreas: [
      'App-ID, Content-ID & Threat Prevention Profiles',
      'SSL Decryption, NAT & High Availability (HA)',
      'GlobalProtect & Centralized Panorama Ops',
    ],
  },
  {
    id: 9,
    code: 'MOD-09',
    title: 'FortiGate Firewall',
    track: 'Next-Gen Firewall',
    status: 'UPCOMING',
    statusLabel: 'UPCOMING',
    filterGroup: 'UPCOMING',
    progress: 0,
    icon: Award,
    description:
      'Enterprise FortiOS firewall deployment, Secure SD-WAN, IPSec VPN tunnels, and Fortinet Security Fabric integration.',
    focusAreas: [
      'FortiOS Policies, Security Profiles & UTM',
      'Secure SD-WAN & Multi-Link Failover',
      'SSL/IPsec VPNs & FortiAnalyzer Logging',
    ],
  },
];

/**
 * Interactive Bento Card with 60fps Mouse-Following Radial Glow
 */
function BentoCard({ children, className = '', glowColor = 'rgba(0, 240, 255, 0.16)' }) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const radialGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 70%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative rounded-2xl border border-white/10 bg-[#0A0B10]/80 backdrop-blur-xl overflow-hidden transition-colors duration-300 hover:border-white/20 ${className}`}
    >
      {/* Cursor-following Spotlight Layer */}
      <motion.div
        style={{ background: radialGlow }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      {/* Top Hairline Highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Smooth Scroll-Triggered Counter for HUD Telemetry
 */
function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTime = null;
    const duration = 1100;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    const rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/**
 * Individual Roadmap Module Card with Accordion Drawer
 */
function RoadmapCard({ mod, isExpanded, onToggle }) {
  const Icon = mod.icon;

  const isCompleted = mod.status === 'COMPLETED';
  const isInProgress = mod.status === 'IN_PROGRESS';
  const isTargetGoal = mod.status === 'TARGET_GOAL';

  const cardBorderClasses = isCompleted
    ? 'border-[#10B981]/35 hover:border-[#10B981]/70 shadow-[0_0_30px_-15px_rgba(16,185,129,0.45)]'
    : isInProgress
    ? 'border-[#00F0FF]/45 hover:border-[#00F0FF]/80 shadow-[0_0_34px_-14px_rgba(0,240,255,0.45)]'
    : isTargetGoal
    ? 'border-amber-400/35 hover:border-purple-400/60 shadow-[0_0_34px_-14px_rgba(251,191,36,0.28)]'
    : 'border-white/10 hover:border-white/20';

  const badgeClasses = isCompleted
    ? 'border-[#10B981]/40 bg-[#10B981]/12 text-[#10B981]'
    : isInProgress
    ? 'border-[#00F0FF]/40 bg-[#00F0FF]/12 text-[#00F0FF]'
    : isTargetGoal
    ? 'border-amber-400/40 bg-gradient-to-r from-amber-500/15 to-purple-500/15 text-amber-300'
    : 'border-white/10 bg-white/[0.04] text-slate-400';

  const iconBoxClasses = isCompleted
    ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
    : isInProgress
    ? 'border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]'
    : isTargetGoal
    ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
    : 'border-white/10 bg-white/[0.04] text-slate-400';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl border bg-[#0A0B10]/85 backdrop-blur-xl overflow-hidden transition-all duration-300 ${cardBorderClasses}`}
    >
      {/* Prestige subtle top gradient for CCIE Target Goal */}
      {isTargetGoal && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-400 via-purple-400 to-amber-400 opacity-80" />
      )}

      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left p-5 sm:p-6 focus:outline-none cursor-pointer"
      >
        {/* Top Row: Module Code + Status Badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-mono-code text-[11px] font-semibold tracking-widest text-slate-500">
            {mod.code} // {mod.track.toUpperCase()}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-code text-[10px] font-semibold tracking-wider ${badgeClasses}`}
          >
            {isCompleted && <CheckCircle2 className="w-3 h-3" />}
            {isInProgress && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F0FF]" />
              </span>
            )}
            {isTargetGoal && <Crown className="w-3 h-3" />}
            {mod.status === 'UPCOMING' && <Lock className="w-3 h-3" />}
            {mod.statusLabel}
          </span>
        </div>

        {/* Title + Icon */}
        <div className="flex items-start gap-3.5">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${iconBoxClasses}`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg font-bold text-white leading-snug">
              {mod.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
              {mod.description}
            </p>
          </div>
        </div>

        {/* Animated Progress Bar for In-Progress Module */}
        {isInProgress && (
          <div className="mt-5 space-y-1.5">
            <div className="flex items-center justify-between font-mono-code text-[11px]">
              <span className="text-[#00F0FF]">ENCOR / ENARSI PROGRESS</span>
              <span className="text-slate-300">{mod.progress}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${mod.progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#10B981] shadow-[0_0_12px_rgba(0,240,255,0.6)]"
              />
            </div>
          </div>
        )}

        {/* Expand Hint Footer */}
        <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono-code text-slate-500">
          <span>{isExpanded ? 'Hide syllabus telemetry' : 'Inspect focus areas'}</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
              isExpanded ? 'rotate-180 text-[#00F0FF]' : ''
            }`}
          />
        </div>
      </button>

      {/* Smooth Accordion Drawer */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-white/[0.02]"
          >
            <div className="p-5 sm:p-6 space-y-3">
              <div className="font-mono-code text-[11px] uppercase tracking-wider text-[#00F0FF]">
                Core Objectives
              </div>
              <ul className="space-y-2">
                {mod.focusAreas.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                  >
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                        isCompleted
                          ? 'bg-[#10B981]'
                          : isTargetGoal
                          ? 'bg-amber-400'
                          : 'bg-[#00F0FF]'
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * Main Module 2 Component: About Bento Grid + 9-Module Certification Roadmap
 */
export default function AboutRoadmap() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [expandedId, setExpandedId] = useState(2); // Default-open CCNP Enterprise

  const filteredModules = ROADMAP_MODULES.filter((mod) => {
    if (activeFilter === 'ALL') return true;
    return mod.filterGroup === activeFilter;
  });

  const handleToggleCard = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="relative w-full bg-[#050507] text-slate-100 overflow-hidden">
      {/* Subtle Ambient Background Glows */}
      <div className="pointer-events-none absolute top-40 -right-40 h-[440px] w-[440px] rounded-full bg-[#00F0FF]/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-20 -left-40 h-[420px] w-[420px] rounded-full bg-[#10B981]/[0.06] blur-[130px]" />

      {/* ========================================================= */}
      {/* SECTION 1: BENTO-GRID "ABOUT & DUAL-CORE IDENTITY"        */}
      {/* ========================================================= */}
      <section
        id="architecture"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16"
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/[0.06] px-3.5 py-1">
            <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#00F0FF]">
              01 // DUAL-CORE IDENTITY
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Engineered for{' '}
            <span className="bg-gradient-to-r from-[#00F0FF] to-[#10B981] bg-clip-text text-transparent">
              Code &amp; Packets
            </span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CARD 1 (Large - The Story) */}
          <BentoCard
            className="lg:col-span-7 p-6 sm:p-8"
            glowColor="rgba(0, 240, 255, 0.14)"
          >
            <div className="flex flex-col justify-between h-full space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 font-mono-code text-xs text-[#10B981]">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  <span>SYSTEM PROFILE // KESHAV SINGH</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Bridging Full-Stack Code &amp; Enterprise Networks
                </h3>

                <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                  Most engineers specialize in either application code or
                  infrastructure. I operate at the intersection—combining
                  production{' '}
                  <span className="text-slate-200 font-medium">
                    MERN Stack engineering
                  </span>{' '}
                  with deep{' '}
                  <span className="text-slate-200 font-medium">
                    Cisco Routing, Switching &amp; Network Security
                  </span>{' '}
                  to build resilient, automated, and secure systems end-to-end.
                </p>
              </div>

              {/* Academic Foundation Credentials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="flex items-center gap-2 text-[#00F0FF] font-mono-code text-[11px] font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    <span>2021 – 2025</span>
                  </div>
                  <div className="mt-1.5 font-display text-sm font-bold text-white">
                    B.Tech in Computer Science
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    Moradabad Institute of Technology
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="flex items-center gap-2 text-[#10B981] font-mono-code text-[11px] font-semibold">
                    <GraduationCap className="w-4 h-4" />
                    <span>2018 – 2021</span>
                  </div>
                  <div className="mt-1.5 font-display text-sm font-bold text-white">
                    Diploma in Engineering
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    Core Systems &amp; Technical Foundation
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* CARD 2 (Stats / Telemetry) */}
          <BentoCard
            className="lg:col-span-5 p-6 sm:p-8"
            glowColor="rgba(16, 185, 129, 0.14)"
          >
            <div className="flex flex-col justify-between h-full space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs text-slate-400 uppercase tracking-wider">
                  LIVE TELEMETRY
                </span>
                <Activity className="w-4 h-4 text-[#10B981]" />
              </div>

              <div className="space-y-5">
                {/* Metric 1 */}
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      <AnimatedCounter target={2} suffix="+" />
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-300 mt-0.5">
                      Industry Internships
                    </div>
                    <div className="font-mono-code text-[11px] text-slate-500 mt-0.5">
                      GeeksforGeeks &amp; Zidio Development
                    </div>
                  </div>
                  <span className="h-10 w-10 rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/10 flex items-center justify-center font-mono-code text-xs font-bold text-[#00F0FF]">
                    EXP
                  </span>
                </div>

                {/* Metric 2 */}
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#10B981]">
                      <AnimatedCounter target={25} suffix="%" />
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-300 mt-0.5">
                      Frontend Load Time Optimization
                    </div>
                    <div className="font-mono-code text-[11px] text-slate-500 mt-0.5">
                      Production React Performance Tuning
                    </div>
                  </div>
                  <span className="h-10 w-10 rounded-lg border border-[#10B981]/25 bg-[#10B981]/10 flex items-center justify-center font-mono-code text-xs font-bold text-[#10B981]">
                    OPT
                  </span>
                </div>

                {/* Metric 3 */}
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#00F0FF]">
                      <AnimatedCounter target={9} suffix="-Step" />
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-300 mt-0.5">
                      Security &amp; Cloud Mastery Roadmap
                    </div>
                    <div className="font-mono-code text-[11px] text-slate-500 mt-0.5">
                      Cisco • AWS • Palo Alto • FortiGate
                    </div>
                  </div>
                  <span className="h-10 w-10 rounded-lg border border-amber-400/25 bg-amber-400/10 flex items-center justify-center font-mono-code text-xs font-bold text-amber-300">
                    MAP
                  </span>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* CARD 3 (Full-Width Dual-Core Stack) */}
          <BentoCard
            className="lg:col-span-12 p-6 sm:p-8"
            glowColor="rgba(0, 240, 255, 0.12)"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
              {/* DEV CORE */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00F0FF]/30 bg-[#00F0FF]/10 text-[#00F0FF]">
                    <Code2 className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="font-mono-code text-xs font-bold tracking-widest uppercase text-[#00F0FF]">
                      DEV CORE
                    </h4>
                    <p className="text-xs text-slate-500">
                      Full-Stack Application Engineering
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {DEV_CORE.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono-code text-xs font-medium text-slate-200 transition-all hover:border-[#00F0FF]/50 hover:bg-[#00F0FF]/10 hover:text-[#00F0FF]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* NETOPS CORE */}
              <div className="space-y-4 pt-6 md:pt-0 md:pl-8">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]">
                    <Network className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="font-mono-code text-xs font-bold tracking-widest uppercase text-[#10B981]">
                      NETOPS CORE
                    </h4>
                    <p className="text-xs text-slate-500">
                      Enterprise Networking &amp; Cloud Security
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {NETOPS_CORE.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono-code text-xs font-medium text-slate-200 transition-all hover:border-[#10B981]/50 hover:bg-[#10B981]/10 hover:text-[#10B981]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: INTERACTIVE 9-MODULE CERTIFICATION ROADMAP     */}
      {/* ========================================================= */}
      <section
        id="certifications"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-28"
      >
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/[0.06] px-3.5 py-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#10B981]">
                02 // 9-MODULE SKILL TREE
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Certification{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#00F0FF] bg-clip-text text-transparent">
                Progression Matrix
              </span>
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-slate-400">
              Click any module to inspect its technical focus areas. Built to
              track the journey from CCNA foundations to CCIE Security, AWS
              Cloud Security, and Next-Gen Firewalls.
            </p>
          </motion.div>

          {/* Animated Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A0B10]/90 p-1.5 backdrop-blur-xl self-start lg:self-auto">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-2 rounded-lg font-mono-code text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#050507]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="roadmap-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#10B981]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 9-Module Interactive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredModules.map((mod) => (
              <RoadmapCard
                key={mod.id}
                mod={mod}
                isExpanded={expandedId === mod.id}
                onToggle={() => handleToggleCard(mod.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}