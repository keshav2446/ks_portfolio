import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ShieldCheck,
  ExternalLink,
  Eye,
  X,
  CheckCircle2,
  Clock,
  Lock,
  Sparkles,
  FileText,
  Layers,
} from 'lucide-react';

const EARNED_CERTIFICATES = [
  {
    id: 'ccna-nb',
    title: 'CCNA (200-301) Training',
    issuer: 'Network Bulls',
    date: 'Aug 2026 – Oct 2026',
    category: 'NETWORKING',
    credentialId: 'ISO 9001:2015 Certified',
    file: 'certificates/ccna-network-bulls.jpg',
    fileType: 'image',
    accent: 'emerald',
  },
  {
    id: 'gfg-mern',
    title: 'MERN Full Stack Web Development',
    issuer: 'GeeksforGeeks',
    date: '27 Jul 2024 – 6 Oct 2024',
    category: 'FULL-STACK',
    credentialId: 'Internship & Training',
    file: 'certificates/gfg-mern.pdf',
    fileType: 'pdf',
    accent: 'cyan',
  },
  {
    id: 'zidio-intern',
    title: 'Web Development Internship',
    issuer: 'Zidio Development',
    date: '02 Jul 2025 – 02 Oct 2025',
    category: 'INTERNSHIP',
    credentialId: 'ID: zid/T3msV2aLVL',
    file: 'certificates/zidio-internship.pdf',
    fileType: 'pdf',
    accent: 'cyan',
  },
  {
    id: 'zidio-train',
    title: 'Web Development Training',
    issuer: 'Zidio Development',
    date: '02 Jul 2025 – 02 Oct 2025',
    category: 'TRAINING',
    credentialId: 'ID: zid/wbycthWkvO',
    file: 'certificates/zidio-training.pdf',
    fileType: 'pdf',
    accent: 'emerald',
  },
  {
    id: 'cisco-c',
    title: 'CLA: Programming Essentials in C',
    issuer: 'Cisco Networking Academy',
    date: '6 Dec 2022',
    category: 'PROGRAMMING',
    credentialId: 'C++ Institute Partner',
    file: 'certificates/cisco-cla-c.pdf',
    fileType: 'pdf',
    accent: 'cyan',
  },
];

const ROADMAP_MODULES = [
  {
    id: 1,
    code: 'MOD-01',
    title: 'CCNA 200-301',
    status: 'completed',
    badge: 'COMPLETED',
    desc: 'Cisco networking fundamentals, Routing & Switching, IP connectivity, VLANs, and network automation basics.',
  },
  {
    id: 2,
    code: 'MOD-02',
    title: 'CCNP Enterprise',
    status: 'in-progress',
    badge: 'IN PROGRESS',
    progress: 65,
    desc: 'Advanced enterprise infrastructure covering ENCOR & ENARSI, dynamic routing protocols, and high availability.',
  },
  {
    id: 3,
    code: 'MOD-03',
    title: 'CCNA Security',
    status: 'upcoming',
    badge: 'UPCOMING',
    desc: 'Core network security fundamentals, threat mitigation, AAA, and hardening Cisco infrastructure.',
  },
  {
    id: 4,
    code: 'MOD-04',
    title: 'CCNP Security',
    status: 'upcoming',
    badge: 'UPCOMING',
    desc: 'Deploying, configuring, maintaining, and troubleshooting enterprise Cisco security solutions.',
  },
  {
    id: 5,
    code: 'MOD-05',
    title: 'CCIE Security V6.1',
    status: 'upcoming',
    badge: 'TARGET GOAL',
    desc: 'Expert-level advanced network security architecture, zero-trust design, and lab mastery.',
  },
  {
    id: 6,
    code: 'MOD-06',
    title: 'AWS Associate',
    status: 'upcoming',
    badge: 'UPCOMING',
    desc: 'Mastering core AWS cloud services including EC2, S3, VPC, IAM, and RDS.',
  },
  {
    id: 7,
    code: 'MOD-07',
    title: 'AWS Cloud Security',
    status: 'upcoming',
    badge: 'UPCOMING',
    desc: 'Identity & Access Management (IAM), cloud defense, and securing multi-account AWS environments.',
  },
  {
    id: 8,
    code: 'MOD-08',
    title: 'Palo Alto Firewall',
    status: 'upcoming',
    badge: 'UPCOMING',
    desc: 'Next-Gen Firewall (NGFW) architecture, PAN-OS configuration, and enterprise threat prevention.',
  },
  {
    id: 9,
    code: 'MOD-09',
    title: 'FortiGate Firewall',
    status: 'upcoming',
    badge: 'UPCOMING',
    desc: 'Enterprise firewall deployment, security policies, IPsec VPNs, and perimeter network defense.',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Modules' },
  { id: 'completed', label: 'Completed' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'upcoming', label: 'Upcoming' },
];

export default function AboutRoadmap() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);

  const filteredModules =
    activeFilter === 'all'
      ? ROADMAP_MODULES
      : ROADMAP_MODULES.filter((m) => m.status === activeFilter);

  // Close modal on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && selectedCert) {
        e.stopPropagation();
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [selectedCert]);

  const getFileUrl = (relativePath) =>
    `${import.meta.env.BASE_URL}${relativePath}`;

  return (
    <div className="relative w-full min-h-screen bg-[#050507] text-slate-100 overflow-hidden pt-20 pb-24">
      {/* Ambient Cyber Glows */}
      <div className="pointer-events-none absolute top-20 -left-40 h-[420px] w-[420px] rounded-full bg-[#00F0FF]/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-32 -right-40 h-[420px] w-[420px] rounded-full bg-[#10B981]/[0.07] blur-[130px]" />

      {/* ========================================================= */}
      {/* SECTION 1: VERIFIED CREDENTIALS VAULT (EARNED CERTS)      */}
      {/* ========================================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/[0.08] px-3.5 py-1">
            <Award className="w-3.5 h-3.5 text-[#10B981]" />
            <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#10B981]">
              01 // VERIFIED CREDENTIALS VAULT
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Earned{' '}
            <span className="bg-gradient-to-r from-[#10B981] to-[#00F0FF] bg-clip-text text-transparent">
              Certifications & Training
            </span>
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-slate-400">
            Click any credential card below to inspect the official certificate
            inside the secure preview modal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EARNED_CERTIFICATES.map((cert, idx) => {
            const isEmerald = cert.accent === 'emerald';

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -5 }}
                className={`group relative rounded-2xl border border-white/10 bg-[#0A0B10]/90 backdrop-blur-xl p-6 flex flex-col justify-between gap-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] transition-all duration-300 ${
                  isEmerald
                    ? 'hover:border-[#10B981]/50 hover:shadow-[0_20px_55px_-20px_rgba(16,185,129,0.22)]'
                    : 'hover:border-[#00F0FF]/50 hover:shadow-[0_20px_55px_-20px_rgba(0,240,255,0.22)]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-semibold tracking-wider ${
                        isEmerald
                          ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
                          : 'border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {cert.category}
                    </span>
                    <span className="font-mono-code text-[11px] text-slate-500">
                      {cert.date}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-300">
                      {cert.issuer}
                    </p>
                    <p className="font-mono-code text-[11px] text-slate-500">
                      {cert.credentialId}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-mono-code text-xs font-semibold transition-all cursor-pointer ${
                      isEmerald
                        ? 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981] hover:text-[#050507]'
                        : 'border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#050507]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Credential</span>
                  </button>

                  <a
                    href={getFileUrl(cert.file)}
                    target="_blank"
                    rel="noreferrer"
                    title="Open in new tab"
                    className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-400 hover:border-white/25 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: 9-MODULE NETWORKING & CLOUD ROADMAP            */}
      {/* ========================================================= */}
      <section
        id="certifications"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 border-t border-white/10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/[0.06] px-3.5 py-1">
              <Layers className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#00F0FF]">
                02 // SKILL-TREE PROGRESSION
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Networking & Security{' '}
              <span className="bg-gradient-to-r from-[#00F0FF] to-[#10B981] bg-clip-text text-transparent">
                Mastery Roadmap
              </span>
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0A0B10]/90 p-1.5 self-start lg:self-auto">
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg font-mono-code text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-[#050507]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="roadmap-filter-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#00F0FF] to-[#10B981]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredModules.map((mod) => {
              const isCompleted = mod.status === 'completed';
              const isInProgress = mod.status === 'in-progress';
              const isTarget = mod.badge === 'TARGET GOAL';

              return (
                <motion.div
                  key={mod.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -5 }}
                  className={`relative rounded-2xl border bg-[#0A0B10]/85 backdrop-blur-xl p-6 flex flex-col justify-between gap-5 transition-colors ${
                    isCompleted
                      ? 'border-[#10B981]/45 shadow-[0_0_30px_-12px_rgba(16,185,129,0.3)]'
                      : isInProgress
                      ? 'border-[#00F0FF]/45 shadow-[0_0_30px_-12px_rgba(0,240,255,0.3)]'
                      : isTarget
                      ? 'border-amber-400/35'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-[11px] text-slate-500">
                        {mod.code}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-bold tracking-wider ${
                          isCompleted
                            ? 'border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]'
                            : isInProgress
                            ? 'border-[#00F0FF]/40 bg-[#00F0FF]/15 text-[#00F0FF]'
                            : isTarget
                            ? 'border-amber-400/40 bg-amber-400/10 text-amber-300'
                            : 'border-white/10 bg-white/5 text-slate-400'
                        }`}
                      >
                        {isCompleted && <ShieldCheck className="w-3 h-3" />}
                        {isInProgress && <Clock className="w-3 h-3 animate-pulse" />}
                        {!isCompleted && !isInProgress && isTarget && (
                          <Sparkles className="w-3 h-3" />
                        )}
                        {!isCompleted && !isInProgress && !isTarget && (
                          <Lock className="w-3 h-3" />
                        )}
                        {mod.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-white">
                      {mod.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>

                  {isInProgress && (
                    <div className="pt-2 space-y-1.5">
                      <div className="flex items-center justify-between font-mono-code text-[10px] text-[#00F0FF]">
                        <span>TRAINING PROGRESS</span>
                        <span>{mod.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#10B981]"
                          style={{ width: `${mod.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ========================================================= */}
      {/* GLASSMORPHIC CERTIFICATE PREVIEW MODAL                    */}
      {/* ========================================================= */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-cyan-400/35 bg-[#0A0C14]/95 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_40px_rgba(0,240,255,0.18)] overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10 bg-white/[0.02]">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono-code text-[11px] text-[#00F0FF]">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{selectedCert.issuer}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">{selectedCert.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white truncate">
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={getFileUrl(selectedCert.file)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono-code text-xs text-slate-200 hover:border-[#00F0FF]/50 hover:text-[#00F0FF] transition-colors"
                  >
                    <span>Open Full</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close modal"
                    className="rounded-lg border border-white/15 bg-white/5 p-1.5 text-slate-300 hover:border-rose-400/50 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body: Image or PDF Preview */}
              <div className="p-4 sm:p-6 overflow-auto flex-1 flex items-center justify-center bg-[#050507]">
                {selectedCert.fileType === 'image' ? (
                  <img
                    src={getFileUrl(selectedCert.file)}
                    alt={selectedCert.title}
                    className="max-h-[70vh] w-auto rounded-xl border border-white/10 object-contain shadow-2xl"
                  />
                ) : (
                  <iframe
                    src={getFileUrl(selectedCert.file)}
                    title={selectedCert.title}
                    className="w-full h-[70vh] rounded-xl border border-white/10 bg-white"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}