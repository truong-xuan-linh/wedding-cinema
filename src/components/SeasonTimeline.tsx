'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '@/lib/weddingData';

export default function SeasonTimeline() {
  const [visible, setVisible] = useState(false);
  const [activeSeason, setActiveSeason] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const { seasons } = weddingData;
  const active = seasons[activeSeason];

  return (
    <section
      ref={sectionRef}
      id="seasons"
      className="section-pad"
      style={{ background: 'var(--cinema-dark)' }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="font-ticket text-[10px] tracking-[0.6em] text-white/20 uppercase mb-2">
            ◆ Storyline ◆
          </div>
          <h2 className="display-md text-white">
            CÂU CHUYỆN TÌNH YÊU
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Season list sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:w-72 flex-shrink-0"
          >
            <div className="space-y-1">
              {seasons.map((season, i) => (
                <button
                  key={season.id}
                  onClick={() => setActiveSeason(i)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="w-full text-left px-4 py-3 transition-all duration-200 relative group"
                  style={{
                    background: activeSeason === i
                      ? 'rgba(229,9,20,0.15)'
                      : hovered === i
                        ? 'rgba(255,255,255,0.04)'
                        : 'transparent',
                    borderLeft: `3px solid ${activeSeason === i ? 'var(--cinema-red)' : 'transparent'}`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-ticket text-[10px] tracking-[0.3em] text-white/30 mb-0.5">
                        {season.season}
                      </div>
                      <div className="font-ticket text-sm text-white font-bold tracking-wide">
                        {season.title}
                      </div>
                      <div className="font-ticket text-[11px] text-white/30 mt-0.5">
                        {season.year} · {season.episodes}
                      </div>
                    </div>
                    <div className="text-white/15 group-hover:text-white/40 transition-colors">
                      ›
                    </div>
                  </div>
                  {activeSeason === i && (
                    <motion.div
                      className="progress-bar"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 8, ease: 'linear' }}
                      onAnimationComplete={() => {
                        setActiveSeason((prev) => (prev + 1) % seasons.length);
                      }}
                    />
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Active season detail */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex-1"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                {/* Featured image */}
                <div className="relative w-full mb-5 overflow-hidden"
                  style={{ aspectRatio: '16/9', background: '#1a1a1a' }}>
                  <Image
                    src={active.coverImage}
                    alt={active.title}
                    fill
                    className="object-cover"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  {/* Bottom info bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="font-ticket text-[10px] tracking-[0.5em] text-white/40 mb-1">
                      {active.season} · {active.year}
                    </div>
                    <h3 className="display-md text-white leading-none mb-1">
                      {active.title}
                    </h3>
                    <div className="heading-serif text-white/50 italic text-sm">
                      "{active.subtitle}"
                    </div>
                  </div>
                  {/* Film strip decoration */}
                  <div className="absolute top-3 right-3">
                    <FilmReel size={40} />
                  </div>
                </div>

                {/* Meta + Synopsis */}
                <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4">
                  <span className="font-ticket text-[11px] text-white/30">
                    📅 {active.year}
                  </span>
                  <span className="font-ticket text-[11px] text-white/30">
                    🎬 {active.episodes}
                  </span>
                  <span className="font-ticket text-[11px]" style={{ color: 'var(--cinema-gold)' }}>
                    {active.mood}
                  </span>
                </div>

                <p
                  className="text-white/65 leading-relaxed text-sm md:text-base"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {active.synopsis}
                </p>

                {/* Season nav arrows */}
                <div className="flex gap-2 mt-5">
                  <button
                    onClick={() => setActiveSeason((p) => (p - 1 + seasons.length) % seasons.length)}
                    className="px-4 py-2 font-ticket text-xs text-white/40 hover:text-white transition-colors"
                    style={{ border: '1px solid #2a2a2a' }}
                  >
                    ← TRƯỚC
                  </button>
                  <button
                    onClick={() => setActiveSeason((p) => (p + 1) % seasons.length)}
                    className="px-4 py-2 font-ticket text-xs text-white/40 hover:text-white transition-colors"
                    style={{ border: '1px solid #2a2a2a' }}
                  >
                    TIẾP →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FilmReel({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="24" r="22" fill="rgba(0,0,0,0.6)" stroke="rgba(200,168,75,0.4)" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="14" fill="rgba(0,0,0,0.4)" stroke="rgba(200,168,75,0.3)" strokeWidth="1" />
      <circle cx="24" cy="24" r="5" fill="rgba(200,168,75,0.6)" />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <circle
          key={angle}
          cx={24 + 14 * Math.cos((angle - 90) * Math.PI / 180)}
          cy={24 + 14 * Math.sin((angle - 90) * Math.PI / 180)}
          r="3"
          fill="rgba(0,0,0,0.8)"
        />
      ))}
    </svg>
  );
}
