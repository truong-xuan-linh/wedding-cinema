'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '@/lib/weddingData';

export default function PhotoGallery() {
  const [visible, setVisible] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { photos } = weddingData;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((p) => p !== null ? (p + 1) % photos.length : null);
      if (e.key === 'ArrowLeft') setLightbox((p) => p !== null ? (p - 1 + photos.length) % photos.length : null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox, photos.length]);

  // Split into rows like Netflix
  const row1 = photos.slice(0, 7);
  const row2 = photos.slice(7, 14);
  const row3 = photos.slice(14, 20);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="section-pad overflow-hidden"
      style={{ background: 'var(--cinema-black)' }}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="font-ticket text-[10px] tracking-[0.6em] text-white/20 uppercase mb-2">
            ◆ Photo Gallery ◆
          </div>
          <h2 className="display-md text-white">
            ALBUM CỦA CHÚNG TÔI
          </h2>
          <p className="font-ticket text-xs text-white/25 mt-1 tracking-wider">
            {photos.length} SHOTS · BEHIND THE SCENES
          </p>
        </motion.div>
      </div>

      {/* Netflix-style rows */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={visible ? { opacity: 1 } : {}}
        transition={{ delay: 0.2 }}
        className="space-y-2"
      >
        {[row1, row2, row3].map((row, rowIdx) => (
          <div
            key={rowIdx}
            className="scroll-row px-5 md:px-12"
          >
            {row.map((photo, i) => (
              <motion.div
                key={photo.id}
                className="poster-card flex-shrink-0 cursor-pointer"
                style={{ width: 'clamp(140px, 20vw, 240px)' }}
                initial={{ opacity: 0, y: 20 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i + rowIdx * 0.05 }}
                onClick={() => setLightbox(photos.indexOf(photo))}
                whileHover={{ scale: 1.06 }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: '2/3', background: '#1a1a1a' }}>
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-all duration-200 flex items-end">
                    <div className="p-2 translate-y-full hover:translate-y-0 transition-transform duration-200 w-full"
                      style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.8), transparent)' }}>
                      <div className="font-ticket text-[10px] tracking-wider text-white/70">{photo.caption}</div>
                    </div>
                  </div>
                  {/* Frame number */}
                  <div className="absolute top-1.5 left-1.5 font-ticket text-[9px] text-white/20 bg-black/40 px-1">
                    #{String(photo.id).padStart(2, '0')}
                  </div>
                </div>
                <div className="py-1.5 px-0.5">
                  <div className="font-ticket text-[11px] text-white/50 truncate">{photo.caption}</div>
                </div>
              </motion.div>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[300] flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.95)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            {/* Film strip top */}
            <div className="absolute top-0 left-0 right-0 flex items-center gap-2 px-4 py-2 overflow-hidden"
              style={{ background: 'rgba(0,0,0,0.8)', borderBottom: '1px solid #2a2a2a' }}>
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="film-hole flex-shrink-0" />
              ))}
            </div>

            <motion.div
              className="relative max-w-4xl max-h-[80vh] mx-4"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Main image */}
              <div className="relative" style={{ maxHeight: '75vh' }}>
                <Image
                  src={photos[lightbox].src}
                  alt={photos[lightbox].caption}
                  width={900}
                  height={600}
                  className="object-contain max-h-[70vh] w-auto mx-auto"
                />
              </div>

              {/* Caption bar */}
              <div className="flex items-center justify-between px-4 py-2 mt-2"
                style={{ background: 'rgba(20,20,20,0.9)', border: '1px solid #2a2a2a' }}>
                <div>
                  <span className="font-ticket text-[10px] text-white/25 mr-3">
                    {lightbox + 1} / {photos.length}
                  </span>
                  <span className="font-ticket text-xs text-white/60">{photos[lightbox].caption}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 font-ticket text-[11px] text-white/40 hover:text-white"
                    style={{ border: '1px solid #2a2a2a' }}
                    onClick={() => setLightbox((p) => p !== null ? (p - 1 + photos.length) % photos.length : null)}
                  >
                    ← PREV
                  </button>
                  <button
                    className="px-3 py-1 font-ticket text-[11px] text-white/40 hover:text-white"
                    style={{ border: '1px solid #2a2a2a' }}
                    onClick={() => setLightbox((p) => p !== null ? (p + 1) % photos.length : null)}
                  >
                    NEXT →
                  </button>
                  <button
                    className="px-3 py-1 font-ticket text-[11px] text-white/40 hover:text-white"
                    style={{ border: '1px solid var(--cinema-red)' }}
                    onClick={() => setLightbox(null)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Film strip bottom */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center gap-2 px-4 py-2 overflow-hidden"
              style={{ background: 'rgba(0,0,0,0.8)', borderTop: '1px solid #2a2a2a' }}>
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="film-hole flex-shrink-0" />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
