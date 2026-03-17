'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '@/lib/weddingData';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(target: number): TimeLeft {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
}

function FlipSegment({ value, label }: { value: number; label: string }) {
  const [prev, setPrev] = useState(value);
  const [flip, setFlip] = useState(false);
  const display = String(value).padStart(2, '0');
  const prevDisplay = String(prev).padStart(2, '0');

  useEffect(() => {
    if (value !== prev) {
      setFlip(true);
      const t = setTimeout(() => {
        setPrev(value);
        setFlip(false);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [value, prev]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="countdown-segment relative overflow-hidden select-none"
        style={{ minWidth: 'clamp(64px, 15vw, 100px)' }}>
        {/* Static display */}
        <div
          className="font-ticket font-bold text-center z-10 relative"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 8vw, 4rem)',
            color: 'var(--cinema-white)',
            lineHeight: 1.1,
          }}
        >
          {display}
        </div>

        {/* Flip animation overlay */}
        {flip && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: 'var(--cinema-card)',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 8vw, 4rem)',
              color: 'var(--cinema-white)',
              zIndex: 20,
            }}
            initial={{ rotateX: 0, opacity: 1 }}
            animate={{ rotateX: -90, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {prevDisplay}
          </motion.div>
        )}

        {/* Red glow when seconds tick */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ boxShadow: 'inset 0 0 20px rgba(229,9,20,0.05)' }} />
      </div>

      <div className="font-ticket text-[10px] tracking-[0.4em] text-white/25 uppercase">
        {label}
      </div>
    </div>
  );
}

export default function Countdown() {
  const [visible, setVisible] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(
    getTimeLeft(weddingData.wedding.dateTimestamp)
  );
  const [married, setMarried] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tick = () => {
      const t = getTimeLeft(weddingData.wedding.dateTimestamp);
      setTimeLeft(t);
      if (t.days === 0 && t.hours === 0 && t.minutes === 0 && t.seconds === 0) {
        setMarried(true);
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const { wedding } = weddingData;

  return (
    <section
      ref={sectionRef}
      id="countdown"
      className="section-pad relative overflow-hidden"
      style={{
        background: 'var(--cinema-panel)',
        borderTop: '1px solid var(--cinema-border)',
        borderBottom: '1px solid var(--cinema-border)',
      }}
    >
      {/* Background image */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div style={{
          backgroundImage: 'url(/6.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '100%',
          height: '100%',
          filter: 'blur(8px)',
        }} />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 vignette pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="font-ticket text-[10px] tracking-[0.8em] text-white/20 uppercase mb-3">
            ◆ SHOWTIME ◆
          </div>

          {/* Flashing "NOW SHOWING" */}
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-6"
            style={{ background: 'rgba(229,9,20,0.15)', border: '1px solid rgba(229,9,20,0.4)' }}
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: 'var(--cinema-red)' }} />
            <span className="font-ticket text-[11px] tracking-[0.4em] text-white/70">
              {married ? 'NOW SHOWING' : 'COMING SOON'}
            </span>
          </motion.div>

          <h2 className="display-title text-white mb-2">
            {married ? 'CHÚC MỪNG ĐÁM CƯỚI!' : 'ĐẾM NGÀY'}
          </h2>
          <h3 className="display-title mb-8" style={{ color: 'var(--cinema-red)' }}>
            {married ? 'Anh Khôi & Minh Châu' : 'CHIẾU PHIM'}
          </h3>

          {married ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-6xl mb-6"
            >
              🎬🎊💍
            </motion.div>
          ) : (
            /* Countdown display */
            <motion.div
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="flex items-start justify-center gap-3 md:gap-5 mb-10"
            >
              <FlipSegment value={timeLeft.days} label="Ngày" />
              <div className="font-ticket text-3xl md:text-5xl text-white/20 mt-2 select-none">:</div>
              <FlipSegment value={timeLeft.hours} label="Giờ" />
              <div className="font-ticket text-3xl md:text-5xl text-white/20 mt-2 select-none">:</div>
              <FlipSegment value={timeLeft.minutes} label="Phút" />
              <div className="font-ticket text-3xl md:text-5xl text-white/20 mt-2 select-none">:</div>
              <FlipSegment value={timeLeft.seconds} label="Giây" />
            </motion.div>
          )}

          {/* Ticket info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="inline-block"
          >
            <div
              className="relative px-8 py-5 text-left"
              style={{
                background: 'rgba(20,20,20,0.9)',
                border: '1px solid var(--cinema-gold)',
                maxWidth: '420px',
              }}
            >
              {/* Ticket holes */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 w-6 h-6 rounded-full"
                style={{ background: 'var(--cinema-panel)', border: '1px solid var(--cinema-gold)' }} />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 w-6 h-6 rounded-full"
                style={{ background: 'var(--cinema-panel)', border: '1px solid var(--cinema-gold)' }} />

              <div className="font-ticket text-[10px] tracking-[0.6em] text-white/20 uppercase mb-3 text-center">
                ADMIT ONE · GOLDEN TICKET
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="font-ticket text-[11px] text-white/30">PHIM:</span>
                  <span className="font-ticket text-xs text-white font-bold">FOREVER &amp; A DAY</span>
                </div>
                <div className="h-px" style={{ background: 'rgba(200,168,75,0.2)' }} />
                <div className="flex justify-between items-center">
                  <span className="font-ticket text-[11px] text-white/30">NGÀY:</span>
                  <span className="font-ticket text-xs" style={{ color: 'var(--cinema-gold)' }}>
                    {wedding.dayOfWeek}, {wedding.dateDisplay}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-ticket text-[11px] text-white/30">SUẤT:</span>
                  <span className="font-ticket text-xs text-white">{wedding.reception.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-ticket text-[11px] text-white/30">RẠP:</span>
                  <span className="font-ticket text-xs text-white text-right max-w-[200px]">
                    {wedding.reception.venue}
                  </span>
                </div>
              </div>
              <div className="h-px my-3" style={{ background: 'rgba(200,168,75,0.2)' }} />
              <div className="font-ticket text-[9px] tracking-[0.4em] text-white/15 text-center">
                ★ ★ ★ ★ ★ &nbsp; RATED G &nbsp; ★ ★ ★ ★ ★
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
