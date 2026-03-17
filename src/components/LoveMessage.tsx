'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '@/lib/weddingData';

export default function LoveMessage() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<'groom' | 'bride'>('groom');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const { groom, bride, loveMessage } = weddingData;

  return (
    <section
      ref={sectionRef}
      className="section-pad relative overflow-hidden"
      style={{ background: 'var(--cinema-dark)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <div style={{
          backgroundImage: 'url(/3.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(16px) saturate(0)',
          width: '100%', height: '100%',
        }} />
      </div>
      <div className="absolute inset-0 vignette" />

      <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="font-ticket text-[10px] tracking-[0.6em] text-white/20 uppercase mb-2">
            ◆ Director's Message ◆
          </div>
          <h2 className="display-md text-white">
            LỜI NHẮN CỦA
          </h2>
          <h2 className="display-md" style={{ color: 'var(--cinema-red)' }}>
            CÔ DÂU & CHÚ RỂ
          </h2>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div
            className="flex"
            style={{ border: '1px solid var(--cinema-border)', background: 'var(--cinema-panel)' }}
          >
            {(['groom', 'bride'] as const).map((who) => (
              <button
                key={who}
                onClick={() => setActive(who)}
                className="px-6 py-2 font-ticket text-xs tracking-[0.2em] uppercase transition-all"
                style={{
                  background: active === who ? 'var(--cinema-red)' : 'transparent',
                  color: active === who ? 'white' : 'rgba(255,255,255,0.35)',
                }}
              >
                {who === 'groom' ? groom.name : bride.name}
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col md:flex-row gap-8 items-center"
          >
            {/* Portrait */}
            <div className="flex-shrink-0">
              <div className="relative w-48 h-64 md:w-56 md:h-72 mx-auto"
                style={{ border: '2px solid var(--cinema-gold)', padding: '4px' }}>
                <Image
                  src={active === 'groom' ? '/7.webp' : '/9.webp'}
                  alt={active === 'groom' ? groom.name : bride.name}
                  fill
                  className="object-cover"
                />
                {/* Film-look overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
                {/* Name plate */}
                <div className="absolute bottom-0 left-0 right-0 p-2 text-center"
                  style={{ background: 'rgba(0,0,0,0.8)' }}>
                  <div className="font-ticket text-[9px] tracking-[0.4em] text-white/40">
                    {active === 'groom' ? groom.tagline : bride.tagline}
                  </div>
                  <div className="font-ticket text-xs text-white font-bold tracking-wider">
                    {active === 'groom' ? groom.fullName : bride.fullName}
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="flex-1">
              {/* Quote mark */}
              <div
                className="font-heading text-8xl leading-none mb-2 select-none"
                style={{ color: 'rgba(229,9,20,0.2)' }}
              >
                "
              </div>
              <p
                className="heading-serif text-lg md:text-xl leading-relaxed text-white/80 mb-4"
              >
                {active === 'groom' ? loveMessage.groom : loveMessage.bride}
              </p>
              <div
                className="font-ticket text-[10px] tracking-[0.5em] text-white/30 uppercase"
              >
                — {active === 'groom' ? groom.fullName : bride.fullName}
              </div>
              {/* Bio */}
              <div className="mt-5 p-4" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--cinema-border)' }}>
                <div className="font-ticket text-[10px] tracking-[0.3em] text-white/20 mb-1 uppercase">BIOGRAPHY</div>
                <p className="text-xs text-white/40 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                  {active === 'groom' ? groom.bio : bride.bio}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
