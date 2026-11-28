import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, RotateCcw } from 'lucide-react';
import IntroCover from './components/IntroCover';
import Hero from './components/Hero';
import PortalDoors from './components/PortalDoors';
import TimeMachineTimeline from './components/TimeMachineTimeline';
import AboutRoadmap from './components/AboutRoadmap';
import ExperienceProjects from './components/ExperienceProjects';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  // Show intro cover on initial load; user enters portfolio hub via LAUNCH
  const [showIntro, setShowIntro] = useState(true);

  // null = Main Hub (Hero + 4 Doors + Year Timeline)
  // 'projects' | 'certifications' | 'experience' | 'skills' | 'contact' = Inside that Door
  const [activeDoor, setActiveDoor] = useState(null);

  const clearUrlHash = () => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const handleLaunchPortfolio = () => {
    clearUrlHash();
    setActiveDoor(null);
    setShowIntro(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReplayIntro = () => {
    clearUrlHash();
    setActiveDoor(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setShowIntro(true);
  };

  const handleOpenDoor = (doorId) => {
    clearUrlHash();
    setActiveDoor(doorId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToDoors = () => {
    clearUrlHash();
    setActiveDoor(null);
    setTimeout(() => {
      const doorsSection = document.getElementById('architecture');
      if (doorsSection) {
        doorsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Allow pressing Escape key to exit a door back to the main hub
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && activeDoor) {
        handleBackToDoors();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDoor]);

  return (
    <div className="min-h-screen bg-[#050507] text-slate-100 selection:bg-[#00F0FF]/25 selection:text-[#00F0FF] overflow-x-clip">
      <AnimatePresence mode="wait">
        {showIntro ? (
          /* ================= INTRO COVER WITH LAUNCH ================= */
          <motion.div
            key="intro-screen"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 1.08,
              filter: 'blur(10px)',
            }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-50"
          >
            <IntroCover onLaunchComplete={handleLaunchPortfolio} />
          </motion.div>
        ) : activeDoor === null ? (
          /* ================= MAIN PORTFOLIO HUB ================= */
          <motion.div
            key="main-hub"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* 1. 3D Holographic Hero */}
            <div id="hero">
              <Hero />
            </div>

            {/* 2. 4 Interactive 3D Doors */}
            <PortalDoors onOpenDoor={handleOpenDoor} />

            {/* 3. "Let's go back in time." Sticky Year Timeline */}
            <TimeMachineTimeline />

            {/* 4. Compact Bottom CTA */}
            <section
              id="contact"
              className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 border-t border-white/10"
            >
              <div className="rounded-3xl border border-cyan-400/20 bg-[#0A0B10]/85 backdrop-blur-xl p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-[0_25px_70px_rgba(0,0,0,0.8)]">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 font-mono-code text-xs text-[#10B981]">
                    <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
                    <span>AVAILABLE FOR NETOPS & FULL-STACK ROLES</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
                    Want to{' '}
                    <span className="bg-gradient-to-r from-[#00F0FF] to-[#10B981] bg-clip-text text-transparent">
                      connect or hire me?
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-400">
                    Connect directly via Gmail, LinkedIn, Instagram
                    (@zeni.security), or GitHub for networking, security, and
                    full-stack opportunities.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenDoor('contact')}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#00F0FF] to-[#10B981] px-7 py-4 text-sm font-bold text-[#050507] shadow-[0_0_32px_-6px_rgba(0,240,255,0.6)] hover:brightness-110 transition-all cursor-pointer shrink-0"
                >
                  <span>Open Contact Gate</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </section>

            {/* Floating Replay Intro Trigger on Main Hub */}
            <button
              type="button"
              onClick={handleReplayIntro}
              className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0B10]/85 px-4 py-2.5 font-mono-code text-[11px] font-semibold text-slate-300 backdrop-blur-xl shadow-lg hover:border-[#00F0FF]/60 hover:text-[#00F0FF] transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>Replay Intro</span>
            </button>
          </motion.div>
        ) : (
          /* ================= INSIDE SELECTED 3D DOOR ================= */
          <motion.div
            key={`door-${activeDoor}`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-screen bg-[#050507] pb-24"
          >
            {/* Render the dedicated module for the opened door */}
            {activeDoor === 'projects' && <ExperienceProjects view="projects" />}
            {activeDoor === 'certifications' && <AboutRoadmap />}
            {activeDoor === 'experience' && <ExperienceProjects view="experience" />}
            {activeDoor === 'skills' && <SkillsSection />}
            {activeDoor === 'contact' && <ContactSection />}

            {/* Floating "← Back to the doors" Button */}
            <motion.button
              type="button"
              onClick={handleBackToDoors}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#0A0B10]/90 px-5 py-3 font-mono-code text-xs font-semibold text-white backdrop-blur-xl shadow-[0_12px_35px_rgba(0,0,0,0.85),0_0_24px_rgba(0,240,255,0.25)] hover:border-[#00F0FF] hover:text-[#00F0FF] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to the doors</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}