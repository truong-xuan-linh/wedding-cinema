'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Phase =
  | 'countdown'
  | 'curtain'
  | 'logo'
  | 'title'
  | 'done';

interface CinemaIntroProps {
  onComplete: () => void;
}

const COUNTDOWN_NUMS = [5, 4, 3, 2, 1];

export default function CinemaIntro({ onComplete }: CinemaIntroProps) {
  const [phase, setPhase] = useState<Phase>('countdown');
  const [countNum, setCountNum] = useState(5);

  useEffect(() => {
    // Film countdown: 5→1, each 600ms
    let tick = 0;
    const countInterval = setInterval(() => {
      tick++;
      if (tick < COUNTDOWN_NUMS.length) {
        setCountNum(COUNTDOWN_NUMS[tick]);
      } else {
        clearInterval(countInterval);
        setPhase('curtain');
        setTimeout(() => setPhase('logo'), 1200);
        setTimeout(() => setPhase('title'), 2800);
      }
    }, 600);

    return () => clearInterval(countInterval);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] overflow-hidden flex items-center justify-center"
        style={{ background: '#000' }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        {/* SCANLINES overlay */}
        <div className="absolute inset-0 scanlines pointer-events-none z-10" />

        {/* ===== FILM COUNTDOWN ===== */}
        <AnimatePresence mode="wait">
          {phase === 'countdown' && (
            <motion.div
              key={`count-${countNum}`}
              className="relative flex items-center justify-center w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {/* Film frame corners */}
              <FilmFrameCorners />

              {/* Horizontal scratch lines */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[15, 35, 55, 75].map((top, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-full"
                    style={{ top: `${top}%`, height: '1px', background: 'rgba(255,255,255,0.08)' }}
                    animate={{ scaleX: [0.2, 1, 0.6, 1], opacity: [0, 0.3, 0, 0.2] }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                  />
                ))}
              </div>

              {/* Center circle countdown — fixed square so SVG + number share the same center */}
              <div
                className="relative z-20"
                style={{ width: 'clamp(200px, 50vw, 260px)', aspectRatio: '1 / 1' }}
              >
                {/* SVG fills the container exactly */}
                <svg
                  width="100%" height="100%"
                  viewBox="0 0 220 220"
                  className="absolute inset-0"
                >
                  <circle cx="110" cy="110" r="100" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                  <circle cx="110" cy="110" r="80" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" strokeDasharray="4 8" />
                  {/* Cross hairs */}
                  <line x1="110" y1="10" x2="110" y2="50" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="110" y1="170" x2="110" y2="210" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="10" y1="110" x2="50" y2="110" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="170" y1="110" x2="210" y2="110" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  {/* Progress ring */}
                  <circle
                    cx="110" cy="110" r="100"
                    fill="none"
                    stroke="rgba(255,255,255,0.6)"
                    strokeWidth="2"
                    strokeDasharray={`${(6 - countNum) / 5 * 628} 628`}
                    strokeLinecap="round"
                    transform="rotate(-90 110 110)"
                  />
                </svg>

                {/* Number — absolutely centered inside the same box */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-white select-none"
                    style={{
                      fontFamily: 'var(--font-display-en)',
                      fontSize: 'clamp(5rem, 18vw, 8rem)',
                      lineHeight: 1,
                      textShadow: '0 0 40px rgba(255,255,255,0.3)',
                      letterSpacing: '0.05em',
                    }}
                    initial={{ scale: 1.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    {countNum}
                  </motion.div>
                </div>

                {/* Frame label below */}
                <div
                  className="absolute font-ticket text-[10px] tracking-[0.4em] text-white/20 uppercase w-full text-center"
                  style={{ bottom: '-2.5rem' }}
                >
                  FRAME {(6 - countNum) * 24}
                </div>
              </div>

              {/* Film strip top & bottom */}
              <FilmStripBorder position="top" />
              <FilmStripBorder position="bottom" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===== CURTAIN REVEAL ===== */}
        <AnimatePresence>
          {(phase === 'curtain' || phase === 'logo' || phase === 'title') && (
            <>
              {/* Left curtain */}
              <motion.div
                className="absolute top-0 left-0 bottom-0 z-30"
                style={{
                  width: '50%',
                  background: 'linear-gradient(180deg, #1a0505 0%, #0a0000 50%, #1a0505 100%)',
                  backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 2px, transparent 2px, transparent 20px)',
                }}
                initial={{ x: 0 }}
                animate={{ x: phase === 'curtain' ? 0 : '-100%' }}
                transition={{ duration: 1, ease: [0.7, 0, 0.3, 1], delay: phase === 'curtain' ? 0.3 : 0 }}
              >
                <div className="absolute right-0 top-0 bottom-0 w-8"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(180,20,20,0.4))' }} />
              </motion.div>

              {/* Right curtain */}
              <motion.div
                className="absolute top-0 right-0 bottom-0 z-30"
                style={{
                  width: '50%',
                  background: 'linear-gradient(180deg, #1a0505 0%, #0a0000 50%, #1a0505 100%)',
                  backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.01) 0px, rgba(255,255,255,0.01) 2px, transparent 2px, transparent 20px)',
                }}
                initial={{ x: 0 }}
                animate={{ x: phase === 'curtain' ? 0 : '100%' }}
                transition={{ duration: 1, ease: [0.7, 0, 0.3, 1], delay: phase === 'curtain' ? 0.3 : 0 }}
              >
                <div className="absolute left-0 top-0 bottom-0 w-8"
                  style={{ background: 'linear-gradient(270deg, transparent, rgba(180,20,20,0.4))' }} />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ===== LOGO + TITLE (single AnimatePresence for clean sequencing) ===== */}
        <AnimatePresence mode="wait">
          {phase === 'logo' && (
            <motion.div
              key="logo"
              className="relative z-20 flex flex-col items-center gap-4 text-center px-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
            >
              {/* Film reel icon */}
              <svg width="60" height="60" viewBox="0 0 60 60" className="mb-2">
                <circle cx="30" cy="30" r="28" fill="none" stroke="rgba(200,168,75,0.7)" strokeWidth="2" />
                <circle cx="30" cy="30" r="18" fill="none" stroke="rgba(200,168,75,0.5)" strokeWidth="2" />
                <circle cx="30" cy="30" r="6" fill="rgba(200,168,75,0.8)" />
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                  <circle
                    key={angle}
                    cx={30 + 18 * Math.cos((angle - 90) * Math.PI / 180)}
                    cy={30 + 18 * Math.sin((angle - 90) * Math.PI / 180)}
                    r="4"
                    fill="rgba(200,168,75,0.6)"
                  />
                ))}
              </svg>
              <div className="font-ticket text-[11px] tracking-[0.6em] text-white/40 uppercase">
                L'AMOUR PICTURES PRESENTS
              </div>
              <div className="w-32 h-px mx-auto" style={{ background: 'linear-gradient(90deg, transparent, rgba(200,168,75,0.6), transparent)' }} />
            </motion.div>
          )}

          {/* ===== TITLE REVEAL ===== */}
          {phase === 'title' && (
            <motion.div
              key="title"
              className="relative z-20 text-center px-6 w-full max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              {/* Studio label */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-ticket text-[10px] tracking-[0.7em] text-white/30 uppercase mb-6"
              >
                L'AMOUR PICTURES PRESENTS
              </motion.div>

              {/* Main title */}
              <motion.h1
                initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="display-en mb-1"
                style={{ color: '#F5F5F1' }}
              >
                FOREVER
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="flex items-center justify-center gap-4 mb-1"
              >
                <div className="flex-1 h-px max-w-[80px]" style={{ background: 'var(--cinema-gold)' }} />
                <span className="font-ticket text-sm tracking-[0.4em]" style={{ color: 'var(--cinema-gold)' }}>&amp;</span>
                <div className="flex-1 h-px max-w-[80px]" style={{ background: 'var(--cinema-gold)' }} />
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: -30, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="display-en mb-8"
                style={{ color: '#F5F5F1' }}
              >
                A DAY
              </motion.h1>

              {/* Couple names */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex items-center justify-center gap-6 mb-6"
              >
                <div className="text-center">
                  <div className="font-ticket text-[10px] tracking-[0.4em] text-white/30 mb-1">STARRING</div>
                  <div className="heading-serif text-2xl md:text-3xl text-white">Anh Khôi</div>
                </div>
                <div className="font-ticket text-white/20 text-xl">&amp;</div>
                <div className="text-center">
                  <div className="font-ticket text-[10px] tracking-[0.4em] text-white/30 mb-1">STARRING</div>
                  <div className="heading-serif text-2xl md:text-3xl text-white">Minh Châu</div>
                </div>
              </motion.div>

              {/* Date */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0 }}
                className="font-ticket text-sm tracking-[0.5em] text-white/40 mb-8"
              >
                30 · 05 · 2026
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="flex flex-col sm:flex-row gap-3 justify-center"
              >
                <button className="btn-red" onClick={onComplete}>
                  ▶ XEM NGAY
                </button>
                <button className="btn-outline" onClick={onComplete}>
                  + THÊM VÀO DS
                </button>
              </motion.div>

              {/* Rating */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="flex items-center justify-center gap-3 mt-6"
              >
                <span className="rating-badge">G</span>
                <span className="font-ticket text-[11px] text-white/25 tracking-wider">Dành cho tất cả · Tình Cảm · Lãng Mạn</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SKIP button — hidden once title is shown */}
        {phase !== 'title' && (
          <button
            onClick={onComplete}
            className="absolute bottom-6 right-6 font-ticket text-xs text-white/20 hover:text-white/60 transition-colors tracking-widest uppercase z-40"
          >
            BỎ QUA →
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function FilmFrameCorners() {
  const corners = [
    { top: 12, left: 12, rotate: 0 },
    { top: 12, right: 12, rotate: 90 },
    { bottom: 12, right: 12, rotate: 180 },
    { bottom: 12, left: 12, rotate: 270 },
  ];
  return (
    <>
      {corners.map((c, i) => (
        <svg
          key={i}
          width="40" height="40" viewBox="0 0 40 40"
          className="absolute pointer-events-none"
          style={{
            top: c.top, left: 'left' in c ? c.left : undefined,
            right: 'right' in c ? c.right : undefined,
            bottom: 'bottom' in c ? c.bottom : undefined,
            transform: `rotate(${c.rotate}deg)`,
          }}
        >
          <path d="M 0 20 L 0 2 L 20 2" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
        </svg>
      ))}
    </>
  );
}

function FilmStripBorder({ position }: { position: 'top' | 'bottom' }) {
  const holes = Array.from({ length: 20 });
  return (
    <div
      className="absolute left-0 right-0 flex items-center"
      style={{
        [position]: 0,
        height: '28px',
        background: 'rgba(0,0,0,0.9)',
        borderTop: position === 'bottom' ? '1px solid rgba(255,255,255,0.06)' : undefined,
        borderBottom: position === 'top' ? '1px solid rgba(255,255,255,0.06)' : undefined,
        zIndex: 5,
      }}
    >
      <div className="flex items-center justify-between w-full px-2">
        {holes.map((_, i) => (
          <div
            key={i}
            style={{
              width: '16px', height: '12px',
              background: '#0a0a0a',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '3px',
              flexShrink: 0,
            }}
          />
        ))}
      </div>
    </div>
  );
}
