'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BackgroundMusicProps {
  autoPlay?: boolean;
}

export default function BackgroundMusic({ autoPlay = false }: BackgroundMusicProps) {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [showVolume, setShowVolume] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.loop = true;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  // Auto-play when user completes intro (they've interacted with the page)
  useEffect(() => {
    if (!autoPlay || !loaded) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.play()
      .then(() => setPlaying(true))
      .catch(() => {/* browser blocked autoplay */});
  }, [autoPlay, loaded]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        // autoplay blocked
      }
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[150] flex items-center gap-2">
      <audio
        ref={audioRef}
        src="/background-music.mp3"
        preload="auto"
        onCanPlay={() => setLoaded(true)}
      />

      {/* Volume slider */}
      <AnimatePresence>
        {showVolume && (
          <motion.div
            initial={{ opacity: 0, x: 12, width: 0 }}
            animate={{ opacity: 1, x: 0, width: 'auto' }}
            exit={{ opacity: 0, x: 12, width: 0 }}
            className="flex items-center gap-2 px-3 py-2 overflow-hidden"
            style={{ background: 'rgba(8,8,8,0.97)', border: '1px solid var(--cinema-red)' }}
          >
            <span
              className="font-ticket text-[10px] text-white/50 tracking-widest flex-shrink-0"
              style={{ fontSize: '0.65rem' }}
            >
              VOL
            </span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 cursor-pointer"
              style={{ accentColor: 'var(--cinema-red)' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main toggle button */}
      <motion.button
        onClick={toggle}
        onMouseEnter={() => setShowVolume(true)}
        onMouseLeave={() => setShowVolume(false)}
        onFocus={() => setShowVolume(true)}
        onBlur={() => setShowVolume(false)}
        className="relative flex items-center justify-center"
        style={{
          width: '44px',
          height: '44px',
          background: playing ? 'var(--cinema-red)' : 'rgba(8,8,8,0.97)',
          border: `2px solid ${playing ? 'var(--cinema-red)' : 'rgba(229,9,20,0.6)'}`,
          boxShadow: playing ? '0 0 16px rgba(229,9,20,0.5)' : '0 0 8px rgba(229,9,20,0.2)',
          cursor: 'pointer',
          flexShrink: 0,
        }}
        whileTap={{ scale: 0.9 }}
        title={playing ? 'Tắt nhạc' : 'Bật nhạc'}
      >
        {playing ? (
          /* Animated sound bars when playing */
          <div className="flex items-end gap-[3px] h-4">
            {[2, 4, 3, 5, 2].map((h, i) => (
              <motion.div
                key={i}
                className="w-[3px] rounded-sm"
                style={{ background: 'white', height: `${h * 3}px` }}
                animate={{ scaleY: [1, 0.3, 1] }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                  delay: i * 0.12,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        ) : (
          /* Muted icon */
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(229,9,20,0.8)" strokeWidth="1.8" strokeLinecap="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="rgba(229,9,20,0.2)" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}
      </motion.button>
    </div>
  );
}
