import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const STORY_MILESTONES = [
  {
    id: '2026',
    year: '2026',
    dateRange: 'AUG 2026 – PRESENT',
    role: 'Network Engineering & CCNP Track',
    org: 'CCNA (200-301) Certified • Network Bulls & EVE-NG Labs',
    location: 'India',
    bullets: [
      'Completed CCNA (200-301) training at Network Bulls and earned Cisco CCNA certification; currently pursuing CCNP Enterprise (ENCOR).',
      'Configuring multi-router topologies in EVE-NG covering OSPF, BGP, route summarization, conditional routing, and IP SLA failover.',
      'Sharing visual networking and cybersecurity breakdowns on @zeni.security while progressing toward CCIE Security and AWS Cloud.',
    ],
  },
  {
    id: '2025',
    year: '2025',
    dateRange: 'JULY 2025 – OCT 2025',
    role: 'Web Developer Intern',
    org: 'Zidio Development',
    location: 'Remote',
    bullets: [
      'Engineered an end-to-end Excel Analytics Platform using React.js, Node.js, Express.js, and MongoDB.',
      'Built automated spreadsheet parsing APIs and interactive chart dashboards for real-time data reporting.',
      'Shipped the Photographers Platform with city/date discovery, subscription tiers, and JWT-secured admin controls.',
    ],
  },
  {
    id: '2024',
    year: '2024',
    dateRange: 'JULY 2024 – OCT 2024',
    role: 'MERN Stack Developer Intern',
    org: 'GeeksforGeeks',
    location: 'Noida',
    bullets: [
      'Developed production full-stack web applications with reusable React.js UI components and RESTful APIs.',
      'Optimized frontend rendering and MongoDB queries, improving page load performance by 25%.',
      'Built a real-time Forest Fire Detection System using Python, TensorFlow, OpenCV, and Tkinter.',
    ],
  },
  {
    id: '2021',
    year: '2021',
    dateRange: 'AUG 2021 – MAY 2025',
    role: 'B.Tech, Computer Science & Engineering',
    org: 'Moradabad Institute of Technology',
    location: 'Moradabad, UP',
    bullets: [
      'Completed B.Tech in CSE with a strong focus on computer networks, data structures, and full-stack software engineering.',
      'Earned CLA: Programming Essentials in C through Cisco Networking Academy (Dec 2022) and completed two industry internships.',
    ],
  },
  {
    id: '2018',
    year: '2018',
    dateRange: 'AUG 2018 – MAY 2021',
    role: 'Diploma in Engineering',
    org: 'Polytechnic / Technical Foundation',
    location: 'India',
    bullets: [
      'Built hands-on engineering fundamentals, core computing concepts, and practical troubleshooting skills.',
      'Established the technical base that later bridged low-level network infrastructure with modern web development.',
    ],
  },
];

export default function TimeMachineTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  // Track which milestone is closest to the viewport center as the user scrolls
  useEffect(() => {
    const observers = [];

    itemRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        {
          rootMargin: '-38% 0px -42% 0px',
          threshold: 0.1,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const activeMilestone = STORY_MILESTONES[activeIndex];
  const progressPercent = ((activeIndex + 1) / STORY_MILESTONES.length) * 100;

  return (
    <section
      id="timeline"
      className="relative w-full bg-[#050507] text-slate-100 py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: STICKY MASSIVE YEAR COUNTER */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 font-mono-code text-xs tracking-widest uppercase text-slate-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF]" />
                <span>My Story</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Let's go back in time.
              </h2>
            </div>

            {/* Huge Animated Year Number */}
            <div className="h-[110px] sm:h-[140px] flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.year}
                  initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -40, opacity: 0, filter: 'blur(8px)' }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-7xl sm:text-8xl lg:text-[116px] font-extrabold leading-none tracking-tighter bg-gradient-to-b from-white via-slate-100 to-slate-500 bg-clip-text text-transparent select-none"
                >
                  {activeMilestone.year}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Active Date Range + Progress Bar + Counter */}
            <div className="space-y-3 max-w-xs">
              <div className="font-mono-code text-xs font-semibold tracking-widest uppercase text-[#00F0FF]">
                {activeMilestone.dateRange}
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono-code text-xs text-slate-400">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(STORY_MILESTONES.length).padStart(2, '0')}
                </span>
                <div className="h-[3px] flex-1 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#00F0FF] to-[#10B981]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: SCROLLABLE MILESTONE LOGS */}
          <div className="lg:col-span-7 space-y-12 sm:space-y-16">
            {STORY_MILESTONES.map((item, idx) => {
              const isActive = idx === activeIndex;

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative rounded-2xl border p-6 sm:p-8 transition-all duration-500 cursor-pointer ${
                    isActive
                      ? 'border-[#00F0FF]/45 bg-[#0A0B10]/95 opacity-100 shadow-[0_20px_60px_-25px_rgba(0,240,255,0.22)]'
                      : 'border-white/[0.06] bg-white/[0.015] opacity-40 hover:opacity-75'
                  }`}
                >
                  {/* Top Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono-code text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold ${
                        isActive ? 'text-[#10B981]' : 'text-slate-500'
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      {item.dateRange}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-500">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>

                  {/* Role & Organization */}
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {item.role}
                  </h3>
                  <p className="font-mono-code text-xs sm:text-sm text-[#00F0FF] mt-1 mb-5">
                    {item.org}
                  </p>

                  {/* Bullet Points */}
                  <ul className="space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                            isActive ? 'bg-[#00F0FF]' : 'bg-slate-600'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}