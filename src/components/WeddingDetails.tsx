'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '@/lib/weddingData';

export default function WeddingDetails() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const { wedding } = weddingData;

  const SCHEDULE = [
    {
      time: wedding.ceremony.time,
      icon: wedding.ceremony.icon,
      title: 'Lễ Thành Hôn',
      venue: wedding.ceremony.venue,
      address: wedding.ceremony.address,
      type: 'CEREMONY',
      color: 'var(--cinema-gold)',
    },
    {
      time: wedding.reception.time,
      icon: wedding.reception.icon,
      title: 'Tiệc Cưới',
      venue: wedding.reception.venue,
      address: `${wedding.reception.address} · ${wedding.reception.hall}`,
      type: 'RECEPTION',
      color: 'var(--cinema-red)',
    },
    {
      time: wedding.afterparty.time,
      icon: wedding.afterparty.icon,
      title: 'After Party',
      venue: wedding.afterparty.venue,
      address: wedding.afterparty.address,
      type: 'AFTER PARTY',
      color: '#8B5CF6',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="details"
      className="section-pad"
      style={{ background: 'var(--cinema-black)' }}
    >
      <div className="max-w-5xl mx-auto px-5 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="font-ticket text-[10px] tracking-[0.6em] text-white/20 uppercase mb-2">
            ◆ Screening Schedule ◆
          </div>
          <h2 className="display-md text-white mb-1">
            LỊCH CHIẾU PHIM
          </h2>
          <p className="font-ticket text-xs text-white/25 tracking-wider">
            {wedding.dayOfWeek.toUpperCase()} · {wedding.dateDisplay} · TP.HỒ CHÍ MINH
          </p>
        </motion.div>

        {/* Screening timeline */}
        <div className="space-y-4">
          {SCHEDULE.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={visible ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              className="flex gap-4 md:gap-6 items-stretch"
            >
              {/* Time column */}
              <div className="flex-shrink-0 flex flex-col items-center">
                <div className="font-ticket font-bold text-sm md:text-base text-white/80 whitespace-nowrap pt-4">
                  {item.time}
                </div>
                {i < SCHEDULE.length - 1 && (
                  <div
                    className="flex-1 w-px mt-2"
                    style={{ background: `linear-gradient(180deg, ${item.color}40, transparent)` }}
                  />
                )}
              </div>

              {/* Card */}
              <div
                className="flex-1 cinema-card p-5 md:p-6 mb-2"
                style={{ borderLeft: `3px solid ${item.color}` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="text-3xl md:text-4xl flex-shrink-0 mt-0.5"
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="font-ticket text-[9px] tracking-[0.4em] uppercase px-2 py-0.5"
                        style={{ background: `${item.color}20`, color: item.color, border: `1px solid ${item.color}40` }}
                      >
                        {item.type}
                      </span>
                    </div>
                    <h3 className="font-ticket text-base md:text-lg text-white font-bold tracking-wide mb-1">
                      {item.title}
                    </h3>
                    <div className="font-ticket text-sm text-white/60 mb-1">
                      {item.venue}
                    </div>
                    <div className="font-ticket text-[11px] text-white/30">
                      📍 {item.address}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Film info footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 p-5 text-center"
          style={{ border: '1px solid var(--cinema-border)', background: 'var(--cinema-panel)' }}
        >
          <div className="font-ticket text-[10px] tracking-[0.6em] text-white/15 uppercase mb-3">
            PRODUCTION CREDITS
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { label: 'Director', value: wedding.director },
              { label: 'Studio', value: wedding.studio },
              { label: 'Runtime', value: wedding.runtime },
              { label: 'Rating', value: `${wedding.rating} — ${wedding.ratingDesc}` },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-ticket text-[10px] tracking-[0.3em] text-white/20 uppercase mb-1">
                  {item.label}
                </div>
                <div className="font-ticket text-xs text-white/55">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
