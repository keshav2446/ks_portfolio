import React, { useState, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from 'framer-motion';
import {
  Network,
  Code2,
  Cpu,
  Cloud,
  Mail,
  ArrowUpRight,
  Terminal,
  ArrowUp,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    id: 'networking',
    code: 'SYS-01 // CORE FOCUS',
    title: 'Networking & Security',
    icon: Network,
    accent: 'emerald',
    skills: [
      { name: 'Cisco IOS', level: 90, status: 'VERIFIED' },
      { name: 'Routing & Switching (CCNA)', level: 95, status: 'CERTIFIED' },
      { name: 'CCNP Enterprise', level: 68, status: 'IN PROGRESS' },
      { name: 'OSPF / BGP / VLANs', level: 88, status: 'ACTIVE' },
      { name: 'EVE-NG Labs', level: 92, status: 'PRODUCTION' },
      { name: 'Network Security', level: 82, status: 'SCALING' },
    ],
  },
  {
    id: 'fullstack',
    code: 'SYS-02 // PRODUCTION',
    title: 'Full-Stack Web (MERN)',
    icon: Code2,
    accent: 'cyan',
    skills: [
      { name: 'React.js', level: 92, status: 'EXPERT' },
      { name: 'Node.js', level: 86, status: 'PRODUCTION' },
      { name: 'Express.js', level: 88, status: 'PRODUCTION' },
      { name: 'MongoDB', level: 85, status: 'PRODUCTION' },
      { name: 'RESTful APIs', level: 90, status: 'VERIFIED' },
      { name: 'JWT Authentication', level: 88, status: 'SECURED' },
      { name: 'Tailwind CSS', level: 94, status: 'EXPERT' },
    ],
  },
  {
    id: 'languages',
    code: 'SYS-03 // COMPUTE & AI',
    title: 'Languages & AI/ML',
    icon: Cpu,
    accent: 'cyan',
    skills: [
      { name: 'JavaScript (ES6+)', level: 92, status: 'PRIMARY' },
      { name: 'Core Java', level: 80, status: 'SOLID' },
      { name: 'Python', level: 84, status: 'ACTIVE' },
      { name: 'TensorFlow', level: 75, status: 'APPLIED' },
      { name: 'OpenCV', level: 78, status: 'APPLIED' },
    ],
  },
  {
    id: 'cloud-tools',
    code: 'SYS-04 // INFRA & OPS',
    title: 'Cloud, Tools & APIs',
    icon: Cloud,
    accent: 'emerald',
    skills: [
      { name: 'AWS (Basic)', level: 72, status: 'EXPANDING' },
      { name: 'Git & GitHub', level: 92, status: 'DAILY' },
      { name: 'GitLab', level: 82, status: 'ACTIVE' },
      { name: 'Postman', level: 90, status: 'DAILY' },
      { name: 'Meta APIs', level: 78, status: 'INTEGRATED' },
      { name: 'Webhooks', level: 84, status: 'AUTOMATED' },
    ],
  },
];

const MARQUEE_STACK = [
  'Cisco IOS',
  'CCNA 200-301',
  'CCNP Enterprise',
  'OSPF & BGP',
  'EVE-NG',
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'JWT Auth',
  'JavaScript ES6+',
  'Core Java',
  'Python',
  'TensorFlow',
  'OpenCV',
  'AWS Cloud',
  'Git & GitHub',
  'Postman',
  'Webhooks',
];

const CONNECT_CHANNELS = [
  {
    id: 'gmail',
    label: 'GMAIL // DIRECT INBOX',
    title: 'keshavsin16@gmail.com',
    description: 'Send a direct email for hiring, NetOps roles, or project collaboration.',
    href: 'mailto:keshavsin16@gmail.com?subject=Opportunity%20%2F%20Collaboration%20—%20Keshav%20Singh',
    external: false,
    accent: 'cyan',
    iconType: 'mail',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN // CAREER NETWORK',
    title: 'linkedin.com/in/keshav-singh',
    description: 'Connect for full-time roles, internships, and engineering updates.',
    href: 'https://linkedin.com/in/keshav-singh',
    external: true,
    accent: 'emerald',
    iconType: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM // @ZENI.SECURITY',
    title: '@zeni.security',
    description: 'Explore networking & cybersecurity visuals, labs, and reels.',
    href: 'https://instagram.com/zeni.security',
    external: true,
    accent: 'cyan',
    iconType: 'instagram',
  },
  {
    id: 'github',
    label: 'GITHUB // SOURCE & REPOS',
    title: 'github.com/keshav2446',
    description: 'Inspect full-stack repositories, web apps, and code architectures.',
    href: 'https://github.com/keshav2446',
    external: true,
    accent: 'emerald',
    iconType: 'github',
  },
];

function GitHubIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function ChannelGlyph({ type, className = 'w-5 h-5' }) {
  if (type === 'mail') return <Mail className={className} />;
  if (type === 'linkedin') return <LinkedInIcon className={className} />;
  if (type === 'instagram') return <InstagramIcon className={className} />;
  return <GitHubIcon className={className} />;
}

function MagneticButton({ children, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.2);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.2);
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

function SkillMatrixCard({ category, index }) {
  const Icon = category.icon;
  const isEmerald = category.accent === 'emerald';

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const glowColor = isEmerald
    ? 'rgba(16, 185, 129, 0.14)'
    : 'rgba(0, 240, 255, 0.14)';

  const radialGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative rounded-2xl border border-white/10 bg-[#0A0B10]/85 backdrop-blur-xl p-6 sm:p-7 overflow-hidden transition-colors duration-300 hover:border-white/20 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.85)]"
    >
      <motion.div
        style={{ background: radialGlow }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
          isEmerald ? 'via-[#10B981]/50' : 'via-[#00F0FF]/50'
        } to-transparent`}
      />

      <div className="relative z-10 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span
              className={`font-mono-code text-[11px] font-semibold tracking-widest uppercase block ${
                isEmerald ? 'text-[#10B981]' : 'text-[#00F0FF]'
              }`}
            >
              {category.code}
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              {category.title}
            </h3>
          </div>

          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
              isEmerald
                ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
                : 'border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]'
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
        </div>

        <div className="space-y-3.5">
          {category.skills.map((skill, idx) => (
            <div key={skill.name} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-slate-200 font-medium">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isEmerald
                        ? 'bg-[#10B981] shadow-[0_0_8px_#10B981]'
                        : 'bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]'
                    }`}
                  />
                  <span>{skill.name}</span>
                </div>
                <span className="font-mono-code text-[10px] tracking-wider text-slate-500">
                  {skill.status}
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.1 + idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`h-full rounded-full ${
                    isEmerald
                      ? 'bg-gradient-to-r from-[#10B981] to-[#00F0FF]'
                      : 'bg-gradient-to-r from-[#00F0FF] to-[#10B981]'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function TechMarquee() {
  return (
    <div className="relative mt-12 overflow-hidden py-4 border-y border-white/10 bg-white/[0.015]">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-[#050507] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-[#050507] to-transparent z-10" />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          duration: 32,
          ease: 'linear',
        }}
        className="flex w-max items-center gap-4"
      >
        {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A0B10]/90 px-4 py-2 font-mono-code text-xs font-medium text-slate-400 transition-all duration-300 hover:border-[#00F0FF]/60 hover:text-[#00F0FF] hover:shadow-[0_0_20px_-6px_rgba(0,240,255,0.6)] cursor-default whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function SkillsContactFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative w-full bg-[#050507] text-slate-100 overflow-hidden">
      <div className="pointer-events-none absolute top-24 -right-40 h-[420px] w-[420px] rounded-full bg-[#00F0FF]/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#10B981]/[0.06] blur-[130px]" />

     

      {/* ========================================================= */}
      {/* SECTION 2: WANT TO CONNECT OR HIRE ME? HUB                */}
      {/* ========================================================= */}
      <section
        id="contact"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 space-y-4"
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/[0.06] px-3.5 py-1">
              <Terminal className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#10B981]">
                06 // CONNECT OR HIRE ME
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/[0.07] px-3.5 py-1">
              <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span className="font-mono-code text-[11px] font-semibold tracking-wider text-[#00F0FF]">
                CCNA VERIFIED • CCNP IN PROGRESS • MERN DEV
              </span>
            </div>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Want to Connect or{' '}
            <span className="bg-gradient-to-r from-[#10B981] to-[#00F0FF] bg-clip-text text-transparent">
              Hire Me?
            </span>
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
            Pick your preferred platform below to email me directly or connect on
            LinkedIn, Instagram, and GitHub for network engineering, security,
            or full-stack opportunities.
          </p>
        </motion.div>

        {/* Enhanced 2x2 Direct Channel Cards (No Dummy Form, No Phone Number) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {CONNECT_CHANNELS.map((channel, index) => {
            const isEmerald = channel.accent === 'emerald';

            return (
              <motion.a
                key={channel.id}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className={`group relative rounded-2xl border border-white/10 bg-[#0A0B10]/90 backdrop-blur-xl p-6 flex flex-col justify-between gap-6 transition-all duration-300 shadow-[0_20px_55px_-25px_rgba(0,0,0,0.9)] ${
                  isEmerald
                    ? 'hover:border-[#10B981]/60 hover:shadow-[0_20px_60px_-20px_rgba(16,185,129,0.28)]'
                    : 'hover:border-[#00F0FF]/60 hover:shadow-[0_20px_60px_-20px_rgba(0,240,255,0.28)]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 min-w-0">
                    <span
                      className={`font-mono-code text-[10px] font-bold tracking-widest uppercase block ${
                        isEmerald ? 'text-[#10B981]' : 'text-[#00F0FF]'
                      }`}
                    >
                      {channel.label}
                    </span>
                    <h3 className="font-mono-code text-base sm:text-lg font-bold text-white truncate">
                      {channel.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {channel.description}
                    </p>
                  </div>

                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      isEmerald
                        ? 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
                        : 'border-[#00F0FF]/35 bg-[#00F0FF]/10 text-[#00F0FF]'
                    }`}
                  >
                    <ChannelGlyph type={channel.iconType} className="w-5 h-5" />
                  </span>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono-code text-xs">
                  <span
                    className={`font-semibold transition-colors ${
                      isEmerald
                        ? 'text-slate-300 group-hover:text-[#10B981]'
                        : 'text-slate-300 group-hover:text-[#00F0FF]'
                    }`}
                  >
                    {channel.id === 'gmail' ? 'Compose Email' : `Open ${channel.id.charAt(0).toUpperCase() + channel.id.slice(1)}`}
                  </span>
                  {channel.external ? (
                    <ExternalLink className="w-4 h-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-[#00F0FF] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: MINIMAL CYBER FOOTER                           */}
      {/* ========================================================= */}
      <footer className="relative z-10 mt-4">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1.5">
            <div className="font-mono-code text-sm font-bold tracking-wider text-white">
              KS <span className="text-[#00F0FF]">//</span> NETDEVOPS
            </div>
            <p className="text-xs text-slate-500">
              © 2026 Keshav Singh. Engineered with React & Framer Motion.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span className="font-mono-code text-[11px] font-semibold tracking-wider text-[#10B981]">
                SYSTEM: ONLINE
              </span>
            </div>

            <MagneticButton>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-mono-code text-xs font-semibold text-slate-200 hover:border-[#00F0FF]/50 hover:bg-[#00F0FF]/10 hover:text-[#00F0FF] transition-all cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>RETURN TO ROOT</span>
              </button>
            </MagneticButton>
          </div>
        </div>
      </footer>
    </div>
  );
}