import React from 'react';
import {
  motion,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';
import {
  Network,
  Code2,
  Cpu,
  Cloud,
  ShieldCheck,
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

export default function SkillsSection() {
  return (
    <div className="relative min-h-screen w-full bg-[#050507] text-slate-100 overflow-hidden">
      <div className="pointer-events-none absolute top-24 -right-40 h-[420px] w-[420px] rounded-full bg-[#00F0FF]/[0.06] blur-[130px]" />
      <div className="pointer-events-none absolute bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#10B981]/[0.06] blur-[130px]" />

      <section
        id="skills"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/[0.06] px-3.5 py-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#00F0FF]">
              04 // SYSTEM CAPABILITIES
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Technical{' '}
            <span className="bg-gradient-to-r from-[#00F0FF] to-[#10B981] bg-clip-text text-transparent">
              Skills & Arsenal Matrix
            </span>
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-slate-400">
            Dual-domain operational stack spanning Cisco enterprise routing,
            production MERN engineering, Python AI/ML pipelines, and cloud tools.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <SkillMatrixCard
              key={category.id}
              category={category}
              index={idx}
            />
          ))}
        </div>

        <TechMarquee />
      </section>
    </div>
  );
}