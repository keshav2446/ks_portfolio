import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  ShieldCheck,
  Briefcase,
  Terminal,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const DOORS_DATA = [
  {
    id: 'projects',
    gateNumber: 'GATE 01',
    plaqueTitle: 'PROJECTS',
    title: 'Deployed Architectures',
    subtitle: 'Full-Stack MERN, AI/ML & Enterprise Network Labs.',
    icon: Layers,
    doorGradient: 'from-[#0B2A3C] via-[#071D2B] to-[#04111A]',
    borderAccent: 'border-[#00F0FF]/55',
    glowColor: 'rgba(0, 240, 255, 0.35)',
    textAccent: 'text-[#00F0FF]',
    badgeBg: 'bg-[#00F0FF]/12 border-[#00F0FF]/40 text-[#00F0FF]',
    points: [
      'Photographers Platform (MERN + JWT + Admin)',
      'Excel Analytics Engine (Automated Parsing)',
      'Forest Fire Detection (TensorFlow + OpenCV)',
      'Enterprise Multi-Router Lab (EVE-NG / CCNP)',
    ],
  },
  {
    id: 'certifications',
    gateNumber: 'GATE 02',
    plaqueTitle: 'CERTIFICATES',
    title: '9-Module Skill Tree',
    subtitle: 'From CCNA foundations to CCIE Security & AWS Cloud.',
    icon: ShieldCheck,
    doorGradient: 'from-[#0B3328] via-[#07231B] to-[#041410]',
    borderAccent: 'border-[#10B981]/55',
    glowColor: 'rgba(16, 185, 129, 0.35)',
    textAccent: 'text-[#10B981]',
    badgeBg: 'bg-[#10B981]/12 border-[#10B981]/40 text-[#10B981]',
    points: [
      'CCNA (200-301) — Certified & Verified',
      'CCNP Enterprise (ENCOR / ENARSI) — In Progress',
      'CCIE Security V6.1 — Target Prestige Goal',
      'AWS Cloud Security, Palo Alto & FortiGate',
    ],
  },
  {
    id: 'experience',
    gateNumber: 'GATE 03',
    plaqueTitle: 'EXPERIENCE',
    title: 'Mission Logs',
    subtitle: 'Production internships in scalable web & API systems.',
    icon: Briefcase,
    doorGradient: 'from-[#221A40] via-[#17112C] to-[#0D0A1A]',
    borderAccent: 'border-violet-400/55',
    glowColor: 'rgba(167, 139, 250, 0.35)',
    textAccent: 'text-violet-300',
    badgeBg: 'bg-violet-400/12 border-violet-400/40 text-violet-300',
    points: [
      'Web Developer Intern @ Zidio Development (2025)',
      'MERN Stack Intern @ GeeksforGeeks (2024)',
      '25% Frontend Load Time Optimization',
      'RESTful APIs, MongoDB & JWT Auth Security',
    ],
  },

  {
    id: 'skills',
    gateNumber: 'GATE 04',
    plaqueTitle: 'SKILLS',
    title: 'Technical Arsenal',
    subtitle: 'Full-stack MERN, enterprise networking, AI/ML & cloud tools.',
    icon: Terminal,
    doorGradient: 'from-[#3B2610] via-[#26180A] to-[#140C05]',
    borderAccent: 'border-amber-400/55',
    glowColor: 'rgba(251, 191, 36, 0.32)',
    textAccent: 'text-amber-300',
    badgeBg: 'bg-amber-400/12 border-amber-400/40 text-amber-300',
    points: [
      'Networking: Cisco IOS, CCNA, CCNP, OSPF/BGP, EVE-NG',
      'Full-Stack: React, Node, Express, MongoDB, Tailwind',
      'Languages & AI: JavaScript, Java, Python, TensorFlow',
      'Cloud & Ops: AWS, Git/GitHub, Postman, Webhooks',
    ],
  },


];

export default function PortalDoors({ onOpenDoor }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [openingDoorId, setOpeningDoorId] = useState(null);

  const activeDoor =
    DOORS_DATA.find((d) => d.id === (openingDoorId || hoveredId)) || null;

  const handleDoorClick = (doorId) => {
    if (openingDoorId) return;
    setOpeningDoorId(doorId);

    // Wait for 3D door swing + camera zoom-in before mounting the destination view
    setTimeout(() => {
      onOpenDoor(doorId);
      setOpeningDoorId(null);
      setHoveredId(null);
    }, 850);
  };

  return (
    <section
      id="architecture"
      className="relative w-full bg-[#050507] text-slate-100 py-24 sm:py-28 overflow-hidden"
    >
      {/* Subtle Ambient Floor Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-[#00F0FF]/[0.05] blur-[140px]" />

      {/* Fullscreen Camera Zoom-Through Overlay when a door is clicked */}
      <AnimatePresence>
        {openingDoorId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="fixed inset-0 z-50 bg-[#050507] pointer-events-none flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-mono-code text-xs tracking-[0.3em] uppercase text-[#00F0FF]"
            >
              Entering Portal...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Heading matching the video's dramatic minimal vibe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/[0.06] px-3.5 py-1">
            <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span className="font-mono-code text-[11px] font-semibold tracking-widest uppercase text-[#00F0FF]">
              SELECT ACCESS PORTAL
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
            Magic happens{' '}
            <span className="bg-gradient-to-r from-[#00F0FF] to-[#10B981] bg-clip-text text-transparent">
              behind the doors
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-400">
            Hover any gate to inspect what's inside. Click to swing it open
            and step directly into that module.
          </p>
        </motion.div>

        {/* 4 DOORS ROW */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-end"
          onMouseLeave={() => {
            if (!openingDoorId) setHoveredId(null);
          }}
        >
          {DOORS_DATA.map((door) => {
            const isHovered = hoveredId === door.id;
            const isOpening = openingDoorId === door.id;
            const isDimmed =
              (hoveredId !== null && hoveredId !== door.id) ||
              (openingDoorId !== null && openingDoorId !== door.id);

            return (
              <motion.div
                key={door.id}
                onMouseEnter={() => {
                  if (!openingDoorId) setHoveredId(door.id);
                }}
                onClick={() => handleDoorClick(door.id)}
                animate={{
                  opacity: isDimmed ? 0.32 : 1,
                  scale: isOpening ? 1.45 : isHovered ? 1.03 : 1,
                  zIndex: isOpening ? 40 : isHovered ? 20 : 1,
                }}
                transition={{
                  duration: isOpening ? 0.75 : 0.32,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative cursor-pointer select-none"
              >
                {/* Outer Arch Door Frame (Dark interior visible when door swings open) */}
                <div
                  style={{ perspective: '1200px' }}
                  className={`relative h-[370px] sm:h-[400px] w-full rounded-t-[130px] rounded-b-xl border-2 bg-[#020305] p-2.5 transition-all duration-300 ${
                    isHovered || isOpening
                      ? `${door.borderAccent}`
                      : 'border-white/10'
                  }`}
                >
                  {/* Glowing Light Beam Inside the Open Doorway */}
                  <div
                    style={{
                      background: `radial-gradient(circle at 50% 45%, ${door.glowColor}, transparent 72%)`,
                    }}
                    className={`pointer-events-none absolute inset-2.5 rounded-t-[120px] rounded-b-lg transition-opacity duration-500 ${
                      isOpening ? 'opacity-100' : 'opacity-30'
                    }`}
                  />

                  {/* Swinging 3D Door Leaf */}
                  <motion.div
                    animate={{
                      rotateY: isOpening ? -108 : isHovered ? -14 : 0,
                    }}
                    transition={{
                      duration: isOpening ? 0.65 : 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                    }}
                    className={`relative h-full w-full rounded-t-[120px] rounded-b-lg border border-white/15 bg-gradient-to-b ${door.doorGradient} overflow-hidden shadow-[inset_0_0_40px_rgba(0,0,0,0.65)] flex flex-col items-center justify-between py-9 px-5`}
                  >
                    {/* Subtle Vertical Wood / Cyber Grooves */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(to right, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 22px)',
                      }}
                    />

                    {/* Top Metallic Plaque */}
                    <div className="relative z-10 mt-3 w-full max-w-[165px] rounded-lg border border-amber-300/45 bg-gradient-to-b from-amber-200/20 to-amber-500/10 px-3 py-2 text-center shadow-[0_6px_18px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                      <span className="font-mono-code text-[9px] tracking-[0.22em] text-amber-200/80 block">
                        {door.gateNumber}
                      </span>
                      <span className="font-display text-xs sm:text-sm font-bold tracking-wider text-amber-100 block mt-0.5">
                        {door.plaqueTitle}
                      </span>
                    </div>

                    {/* Door Recessed Center Panel */}
                    <div className="relative z-10 w-full flex-1 my-5 rounded-xl border border-white/10 bg-black/20 flex items-center justify-center">
                      <door.icon
                        className={`w-10 h-10 transition-transform duration-300 ${
                          door.textAccent
                        } ${isHovered ? 'scale-110' : 'opacity-70'}`}
                      />
                    </div>

                    {/* Brass / Cyber Door Handle + Keyhole (Right Side) */}
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-2">
                      {/* Lever Handle */}
                      <div className="flex items-center">
                        <span className="h-2.5 w-8 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 shadow-[0_2px_10px_rgba(251,191,36,0.45)] -mr-1.5" />
                        <span className="h-5 w-5 rounded-full border border-amber-200/70 bg-gradient-to-br from-amber-300 to-amber-600 shadow-md" />
                      </div>
                      {/* Keyhole */}
                      <div className="h-4 w-2.5 rounded-full bg-black/70 border border-amber-300/40 flex flex-col items-center justify-center">
                        <span className="h-1 w-1 rounded-full bg-amber-300/70" />
                      </div>
                    </div>

                    {/* Bottom "Click to open" Pill */}
                    <div
                      className={`relative z-10 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono-code text-[11px] font-semibold transition-all duration-300 ${
                        isHovered
                          ? 'border-white/40 bg-white text-[#050507] shadow-[0_0_20px_rgba(255,255,255,0.35)]'
                          : 'border-white/15 bg-black/40 text-slate-300'
                      }`}
                    >
                      <span>Click to open</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Preview HUD Drawer (Shows details of whichever door is hovered) */}
        <div className="mt-8 min-h-[132px]">
          <AnimatePresence mode="wait">
            {activeDoor ? (
              <motion.div
                key={activeDoor.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="rounded-2xl border border-white/15 bg-[#0A0B10]/90 backdrop-blur-xl p-6 sm:p-7 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-5 space-y-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-code text-[10px] font-semibold tracking-widest ${activeDoor.badgeBg}`}
                    >
                      {activeDoor.gateNumber} // PREVIEW
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {activeDoor.title}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {activeDoor.subtitle}
                    </p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeDoor.points.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-xs sm:text-sm text-slate-200"
                      >
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                            activeDoor.id === 'projects'
                              ? 'bg-[#00F0FF]'
                              : activeDoor.id === 'certifications'
                              ? 'bg-[#10B981]'
                              : activeDoor.id === 'experience'
                              ? 'bg-violet-400'
                              : 'bg-amber-400'
                          }`}
                        />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="idle-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-dashed border-white/10 bg-white/[0.015] p-6 text-center"
              >
                <p className="font-mono-code text-xs tracking-wider text-slate-500">
                  HOVER OVER ANY OF THE 4 GATES ABOVE TO INSPECT ITS CONTENTS •
                  CLICK TO ENTER
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}