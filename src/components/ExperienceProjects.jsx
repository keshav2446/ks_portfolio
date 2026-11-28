import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';
import {
  Briefcase,
  Calendar,
  MapPin,
  Layers,
  Camera,
  FileSpreadsheet,
  Flame,
  Network,
  ExternalLink,
  Code2,
  X,
  CheckCircle2,
  ArrowUpRight,
  Terminal,
} from 'lucide-react';

const EXPERIENCE_LOGS = [
  {
    id: 'zidio',
    code: 'LOG-02 // RECENT',
    company: 'Zidio Development',
    role: 'Web Developer Intern',
    period: 'July 2025 – Oct 2025',
    location: 'Remote',
    accent: 'cyan',
    highlights: [
      'Built a web-based Excel Analytics Platform during a 3-month internship.',
      'Developed responsive React.js interfaces for file upload and interactive chart visualization.',
      'Engineered Node.js & Express.js backend APIs for automated file processing and data analysis.',
      'Integrated MongoDB for structured storage and fast querying.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'gfg',
    code: 'LOG-01 // PRODUCTION',
    company: 'GeeksforGeeks',
    role: 'MERN Stack Developer Intern',
    period: 'July 2024 – Oct 2024',
    location: 'Noida',
    accent: 'emerald',
    highlights: [
      'Developed production full-stack web applications using the MERN stack.',
      'Built reusable UI components and optimized frontend performance, improving load time by 25%.',
      'Designed RESTful APIs and optimized MongoDB queries to reduce API response latency.',
      'Implemented JWT-based authentication and secure backend practices.',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'JWT Auth', 'REST APIs'],
  },
];

const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'AI / ML', 'Networking'];

const PROJECTS = [
  {
    id: 'photographers-platform',
    code: 'ARCH-01',
    title: 'Photographers Platform',
    year: '2025',
    category: 'Full-Stack',
    tagline: 'Freelancing & Community Network for Photographers.',
    summary:
      'A scalable full-stack marketplace and community hub connecting clients with verified photographers through dynamic location/schedule discovery and subscription tiers.',
    icon: Camera,
    accent: 'cyan',
    highlights: [
      'Photographer profile system featuring curated portfolios, gear/equipment lists, and live availability.',
      'Dynamic multi-parameter search engine filtering photographers by city, date, and time slots.',
      'Yearly subscription system backed by secure JWT authentication and a dedicated admin panel.',
      'Modular, scalable backend architecture engineered for real-time booking and chat expansion.',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'JWT Auth'],
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'excel-analytics',
    code: 'ARCH-02',
    title: 'Excel Analytics Platform',
    year: '2025',
    category: 'Full-Stack',
    tagline: 'Automated Excel Data Analysis & Visualization Engine.',
    summary:
      'An interactive analytics suite built to ingest raw spreadsheet datasets, parse structured records on the server, and render dynamic executive charts in real time.',
    icon: FileSpreadsheet,
    accent: 'emerald',
    highlights: [
      'Seamless drag-and-drop Excel file upload pipeline with client-side validation.',
      'Automated Node.js & Express.js backend parsing and statistical aggregation engine.',
      'Interactive chart-based reporting dashboard for rapid visual trend exploration.',
      'Structured MongoDB persistence layer enabling fast historical dataset querying.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'forest-fire-detection',
    code: 'ARCH-03',
    title: 'Forest Fire Detection System',
    year: '2024',
    category: 'AI / ML',
    tagline: 'Deep Learning Real-Time Fire Monitoring System.',
    summary:
      'Computer vision surveillance pipeline designed to detect early-stage wildfire signatures from live video feeds and dispatch instant automated alerts.',
    icon: Flame,
    accent: 'amber',
    highlights: [
      'Real-time computer vision fire detection model built with TensorFlow & OpenCV.',
      'Custom Tkinter desktop monitoring GUI displaying live frame inference and confidence telemetry.',
      'Automated SMTP email alert triggers with incident snapshots upon threshold detection.',
      'Optimized frame-processing loop for low-latency continuous monitoring.',
    ],
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Tkinter'],
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'enterprise-multi-router-lab',
    code: 'ARCH-04',
    title: 'Enterprise Multi-Router Lab (CCNA / CCNP)',
    year: '2026',
    category: 'Networking',
    tagline: 'High-Availability Routing, Summarization & Failover Topology.',
    summary:
      'Production-grade multi-router enterprise topology emulated in EVE-NG to validate deterministic path selection, route summarization, and automatic failover.',
    icon: Network,
    accent: 'emerald',
    highlights: [
      'Designed multi-router topologies in EVE-NG implementing clean CIDR route summarization.',
      'Engineered primary and backup floating static routes for zero-downtime path failover.',
      'Configured OSPF/BGP routing concepts, loopback segmentation, and traffic engineering.',
      'Validated end-to-end reachability, convergence behavior, and secure network segmentation.',
    ],
    tech: ['Cisco IOS', 'EVE-NG', 'Routing & Switching', 'CCNP Labs'],
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
];

/**
 * Interactive 3D Tilt Spotlight Project Card
 */
function ProjectSpotlightCard({ project, onSelect }) {
  const cardRef = useRef(null);
  const Icon = project.icon;

  // Cursor Spotlight Coordinates
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  // Normalized 3D Tilt Coordinates
  const normX = useMotionValue(0.5);
  const normY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(normY, [0, 1], [6, -6]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(normX, [0, 1], [-6, 6]), {
    stiffness: 240,
    damping: 22,
  });

  const glowColor =
    project.accent === 'emerald'
      ? 'rgba(16, 185, 129, 0.16)'
      : project.accent === 'amber'
      ? 'rgba(251, 191, 36, 0.15)'
      : 'rgba(0, 240, 255, 0.16)';

  const radialGlow = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 70%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    normX.set(x / rect.width);
    normY.set(y / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    normX.set(0.5);
    normY.set(0.5);
  };

  const accentBadge =
    project.accent === 'emerald'
      ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
      : project.accent === 'amber'
      ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
      : 'border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]';

  const cornerBorderColor =
    project.accent === 'emerald'
      ? 'border-[#10B981]'
      : project.accent === 'amber'
      ? 'border-amber-400'
      : 'border-[#00F0FF]';

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <motion.article
        ref={cardRef}
        layout
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="group relative h-full rounded-2xl border border-white/10 bg-[#0A0B10]/85 backdrop-blur-xl p-6 sm:p-7 overflow-hidden cursor-pointer transition-colors duration-300 hover:border-white/25 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.85)] flex flex-col justify-between"
      >
        {/* Cursor-Tracking Radial Spotlight */}
        <motion.div
          style={{ background: radialGlow }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Glowing Corner Accents on Hover */}
        <span
          className={`pointer-events-none absolute top-0 right-0 h-8 w-8 border-t-2 border-r-2 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${cornerBorderColor}`}
        />
        <span
          className={`pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${cornerBorderColor}`}
        />

        {/* Top Content */}
        <div className="relative z-10 space-y-5">
          {/* Header Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl border ${accentBadge}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono-code text-[11px] font-semibold tracking-widest text-slate-500 block">
                  {project.code} // {project.year}
                </span>
                <span className="font-mono-code text-xs font-medium text-slate-300">
                  {project.category}
                </span>
              </div>
            </div>

            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 group-hover:scale-110 group-hover:border-[#00F0FF]/50 group-hover:bg-[#00F0FF]/10 group-hover:text-[#00F0FF]">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          {/* Title & Tagline */}
          <div className="space-y-2">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-slate-300">
              {project.tagline}
            </p>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Footer: Tech Stack Pills + Inspect Trigger */}
        <div className="relative z-10 mt-6 pt-5 border-t border-white/10 space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-code text-[11px] text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs font-mono-code">
            <span className="text-slate-500 group-hover:text-slate-300 transition-colors">
              Click to inspect architecture
            </span>
            <span className="text-[#00F0FF] inline-flex items-center gap-1 font-semibold transition-transform duration-300 group-hover:translate-x-1">
              <span>VIEW SPECS</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/**
 * Glassmorphic Project Detail Modal
 */
function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;
  const Icon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0A0B10]/95 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.9),0_0_50px_-15px_rgba(0,240,255,0.25)]"
      >
        {/* Top Glowing Accent Line */}
        <div className="sticky top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00F0FF] via-[#10B981] to-[#00F0FF] z-20" />

        <div className="p-6 sm:p-8 space-y-6">
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono-code text-xs text-slate-400">
                  <span className="text-[#00F0FF] font-semibold">
                    {project.code}
                  </span>
                  <span>•</span>
                  <span>{project.category}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  {project.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tagline & Summary */}
          <div className="space-y-2 border-y border-white/10 py-5">
            <p className="text-sm sm:text-base font-semibold text-[#10B981]">
              {project.tagline}
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Architecture Highlights */}
          <div className="space-y-3">
            <div className="font-mono-code text-xs font-semibold uppercase tracking-widest text-[#00F0FF]">
              Architecture &amp; Engineering Highlights
            </div>
            <ul className="space-y-2.5">
              {project.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <div className="font-mono-code text-xs font-semibold uppercase tracking-widest text-slate-400">
              Tech Stack &amp; Tools
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-[#00F0FF]/25 bg-[#00F0FF]/[0.07] px-3 py-1.5 font-mono-code text-xs font-medium text-[#00F0FF]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white hover:border-[#00F0FF]/50 hover:bg-[#00F0FF]/10 transition-all"
            >
              <Github className="w-4 h-4 text-[#00F0FF]" />
              <span>Source Code</span>
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#10B981] px-5 py-2.5 text-sm font-bold text-[#050507] hover:brightness-110 transition-all"
            >
              <span>Live Architecture</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Main Module 3 Component: Experience Timeline + Interactive 3D Projects
 */
export default function ExperienceProjects() {
  const timelineRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Scroll-Linked Vertical Laser Beam
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothBeamProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const beamScaleY = useTransform(smoothBeamProgress, [0, 1], [0, 1]);

  const filteredProjects = PROJECTS.filter((project) =>
    activeCategory === 'All' ? true : project.category === activeCategory
  );

  return (
    <div className="relative w-full bg-[#050507] text-slate-100 overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute top-32 -left-40 h-[420px] w-[420px] rounded-full bg-[#00F0FF]/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-32 -right-40 h-[420px] w-[420px] rounded-full bg-[#10B981]/[0.06] blur-[130px]" />

      {/* ========================================================= */}
      {/* SECTION 1: SCROLL-LINKED EXPERIENCE TIMELINE              */}
      {/* ========================================================= */}
      <section
        id="experience"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-20"
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/[0.06] px-3.5 py-1">
            <Briefcase className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#00F0FF]">
              03 // MISSION LOGS
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Industry{' '}
            <span className="bg-gradient-to-r from-[#00F0FF] to-[#10B981] bg-clip-text text-transparent">
              Experience Timeline
            </span>
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-slate-400">
            Production full-stack engineering internships focused on scalable
            MERN systems, API latency reduction, and high-performance React UIs.
          </p>
        </motion.div>

        {/* Scroll-Linked Vertical Timeline Container */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12 space-y-10">
          {/* Static Track Line */}
          <div className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-white/10 rounded-full" />

          {/* Glowing Animated Laser Beam */}
          <motion.div
            style={{ scaleY: beamScaleY, transformOrigin: 'top' }}
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[#00F0FF] via-[#10B981] to-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.85)]"
          />

          {EXPERIENCE_LOGS.map((item, idx) => {
            const isCyan = item.accent === 'cyan';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <span
                  className={`absolute -left-8 sm:-left-12 top-7 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border bg-[#050507] ${
                    isCyan
                      ? 'border-[#00F0FF] shadow-[0_0_18px_rgba(0,240,255,0.65)]'
                      : 'border-[#10B981] shadow-[0_0_18px_rgba(16,185,129,0.65)]'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isCyan ? 'bg-[#00F0FF]' : 'bg-[#10B981]'
                    }`}
                  />
                </span>

                {/* Experience Glass Card */}
                <div className="rounded-2xl border border-white/10 bg-[#0A0B10]/85 backdrop-blur-xl p-6 sm:p-8 hover:border-white/20 transition-colors shadow-[0_20px_60px_-25px_rgba(0,0,0,0.85)]">
                  {/* Top Meta Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-code text-[11px] font-semibold tracking-wider ${
                        isCyan
                          ? 'border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]'
                          : 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
                      }`}
                    >
                      <Terminal className="w-3 h-3" />
                      {item.code}
                    </span>

                    <div className="flex flex-wrap items-center gap-4 font-mono-code text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Role & Company */}
                  <div className="mb-5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {item.company}
                    </h3>
                    <p
                      className={`font-mono-code text-sm font-medium mt-0.5 ${
                        isCyan ? 'text-[#00F0FF]' : 'text-[#10B981]'
                      }`}
                    >
                      {item.role}
                    </p>
                  </div>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2.5 mb-6">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                            isCyan ? 'bg-[#00F0FF]' : 'bg-[#10B981]'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {item.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-code text-xs text-slate-200 hover:border-[#00F0FF]/40 hover:text-[#00F0FF] transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: INTERACTIVE 3D PROJECTS SHOWCASE               */}
      {/* ========================================================= */}
      <section
        id="projects"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-28"
      >
        {/* Header + Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/[0.06] px-3.5 py-1">
              <Layers className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#10B981]">
                04 // DEPLOYED ARCHITECTURES
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Featured{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#00F0FF] bg-clip-text text-transparent">
                3D Project Matrix
              </span>
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-slate-400">
              Hover to explore cursor-tracked telemetry and click any card to
              open the full architecture breakdown.
            </p>
          </motion.div>

          {/* Category Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A0B10]/90 p-1.5 backdrop-blur-xl self-start lg:self-auto">
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3.5 py-2 rounded-lg font-mono-code text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#050507]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#10B981]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Responsive 3D Spotlight Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectSpotlightCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Glassmorphic Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}