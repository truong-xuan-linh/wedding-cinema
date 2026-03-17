'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '@/lib/weddingData';

interface HeroSectionProps {
  guestName?: string;
}

const HERO_IMAGES = ['/14.webp', '/11.webp', '/5.webp', '/2.webp'];

export default function HeroSection({ guestName }: HeroSectionProps) {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const { wedding, groom, bride } = weddingData;

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '100svh' }}>
      {/* Background image carousel */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentImg}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
          >
            <Image
              src={HERO_IMAGES[currentImg]}
              alt="Wedding hero"
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Netflix-style dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full min-h-[100svh] max-w-7xl mx-auto px-5 md:px-12 pb-16 pt-24">
        <div className="max-w-2xl">
          {/* Guest name */}
          {guestName && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5"
                style={{ background: 'rgba(229,9,20,0.15)', border: '1px solid rgba(229,9,20,0.4)' }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--cinema-red)' }} />
                <span className="font-ticket text-[11px] tracking-[0.3em] text-white/60 uppercase">STARRING</span>
              </div>
              <div
                className="heading-serif text-3xl md:text-4xl mt-2"
                style={{ color: 'var(--cinema-gold-light)' }}
              >
                {guestName}
              </div>
            </motion.div>
          )}

          {/* Studio */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-ticket text-[10px] tracking-[0.7em] text-white/30 uppercase mb-3"
          >
            L'Amour Pictures
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="display-en mb-3"
            style={{ color: 'var(--cinema-white)' }}
          >
            {wedding.title}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="heading-serif text-lg md:text-xl text-white/60 mb-5"
          >
            {wedding.tagline}
          </motion.p>

          {/* Metadata row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap items-center gap-3 mb-6 font-ticket text-xs text-white/50"
          >
            <span className="rating-badge text-white/60 border-white/30">
              {wedding.rating}
            </span>
            <span style={{ color: 'var(--cinema-gold)' }}>★★★★★</span>
            <span>·</span>
            <span>{wedding.runtime}</span>
            <span>·</span>
            <span>{wedding.genre}</span>
            <span>·</span>
            <span>{wedding.dateDisplay}</span>
          </motion.div>

          {/* Cast row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="flex items-center gap-6 mb-7"
          >
            <div>
              <div className="font-ticket text-[10px] tracking-[0.4em] text-white/25 uppercase mb-0.5">Chú Rể</div>
              <div className="heading-serif text-xl text-white">{groom.name}</div>
            </div>
            <div className="font-ticket text-white/20">&amp;</div>
            <div>
              <div className="font-ticket text-[10px] tracking-[0.4em] text-white/25 uppercase mb-0.5">Cô Dâu</div>
              <div className="heading-serif text-xl text-white">{bride.name}</div>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap gap-3"
          >
            <a href="#seasons" className="btn-red">
              ▶ XEM NGAY
            </a>
            <a href="#details" className="btn-outline">
              ℹ THÔNG TIN BUỔI TIỆC
            </a>
          </motion.div>
        </div>
      </div>

      {/* Image progress dots */}
      <div className="absolute bottom-6 right-6 z-20 flex gap-1.5">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentImg(i)}
            className="transition-all duration-300"
            style={{
              width: i === currentImg ? '20px' : '6px',
              height: '4px',
              background: i === currentImg ? 'var(--cinema-red)' : 'rgba(255,255,255,0.25)',
            }}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
