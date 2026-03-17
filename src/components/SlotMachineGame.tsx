'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SYMBOLS = ['🎬', '💍', '💕', '🌹', '🎊', '🥂', '🎭', '⭐'];

const PRIZE_MESSAGES: Record<string, string> = {
  '🎬🎬🎬': 'JACKPOT! Bạn là khán giả VIP của buổi tiệc! 🎉',
  '💍💍💍': 'NHẪN ĐÔI! Tình yêu của họ sẽ mãi trường tồn! 💍',
  '💕💕💕': 'TRIPLE LOVE! Hạnh phúc nhân ba cho cả nhà! 💕',
  '🌹🌹🌹': 'HOA HỒNG! Cuộc sống ngọt ngào như hoa hồng! 🌹',
  '🎊🎊🎊': 'CONFETTI! Tiệc vui không ngừng! 🎊',
  '🥂🥂🥂': 'NÂNG LY! Chúc mừng! Cụng ly nào! 🥂',
  '🎭🎭🎭': 'PERFECT CAST! Cặp đôi hoàn hảo nhất mùa! 🎭',
  '⭐⭐⭐': 'FULL STARS! 5 sao không đủ mô tả! ⭐',
};

const NEAR_MISS_MESSAGES = [
  'Gần rồi! Thử lại nào! 🎯',
  'Sắp trúng rồi đó! 🤞',
  'Lần này chưa phải nhưng tình yêu luôn thắng! 💪',
  'Tiếp tục thử nhé! Hên xui mà! 🎲',
  'Chúc mừng anyway — vì hôm nay là ngày vui! 🎉',
];

function Reel({ spinning, targetSymbol, delay }: { spinning: boolean; targetSymbol: string; delay: number }) {
  const [displaySymbol, setDisplaySymbol] = useState(SYMBOLS[0]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (spinning) {
      let i = 0;
      intervalRef.current = setInterval(() => {
        i++;
        setDisplaySymbol(SYMBOLS[i % SYMBOLS.length]);
      }, 80);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      const t = setTimeout(() => {
        setDisplaySymbol(targetSymbol);
      }, delay);
      return () => clearTimeout(t);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [spinning, targetSymbol, delay]);

  return (
    <div
      className="flex items-center justify-center relative overflow-hidden"
      style={{
        width: 'clamp(72px, 20vw, 100px)',
        height: 'clamp(80px, 22vw, 110px)',
        background: 'var(--cinema-black)',
        border: '2px solid var(--cinema-border)',
        borderRadius: 4,
        boxShadow: spinning ? '0 0 16px rgba(229,9,20,0.3) inset' : 'none',
      }}
    >
      {/* Top & bottom shadows for depth */}
      <div className="absolute top-0 left-0 right-0 h-6 pointer-events-none z-10"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.6), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-6 pointer-events-none z-10"
        style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.6), transparent)' }} />

      <motion.div
        className="text-4xl md:text-5xl select-none"
        animate={spinning ? { y: [0, -8, 0] } : { y: 0 }}
        transition={spinning ? { duration: 0.15, repeat: Infinity } : { duration: 0.2 }}
      >
        {displaySymbol}
      </motion.div>
    </div>
  );
}

export default function SlotMachineGame() {
  const [visible, setVisible] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [reels, setReels] = useState(['🎬', '💍', '💕']);
  const [result, setResult] = useState<string | null>(null);
  const [spins, setSpins] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const spin = useCallback(() => {
    if (spinning) return;

    setSpinning(true);
    setShowResult(false);
    setResult(null);
    setSpins((p) => p + 1);

    // Decide outcome
    const isJackpot = Math.random() < 0.15; // 15% chance to match
    let s1: string, s2: string, s3: string;

    if (isJackpot) {
      const sym = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      s1 = s2 = s3 = sym;
    } else {
      // Occasionally do 2 matching for near-miss
      const near = Math.random() < 0.3;
      if (near) {
        const sym = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        s1 = sym;
        s2 = sym;
        s3 = SYMBOLS[(SYMBOLS.indexOf(sym) + 1 + Math.floor(Math.random() * (SYMBOLS.length - 1))) % SYMBOLS.length];
      } else {
        do {
          s1 = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
          s2 = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
          s3 = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        } while (s1 === s2 && s2 === s3);
      }
    }

    setReels([s1, s2, s3]);

    // Stop after 2 seconds
    setTimeout(() => {
      setSpinning(false);
      setTimeout(() => {
        const key = [s1, s2, s3].join('');
        const msg = PRIZE_MESSAGES[key];
        if (msg) {
          setResult(msg);
        } else {
          setResult(NEAR_MISS_MESSAGES[Math.floor(Math.random() * NEAR_MISS_MESSAGES.length)]);
        }
        setShowResult(true);
      }, 700);
    }, 2000);
  }, [spinning]);

  const isWin = result ? Object.values(PRIZE_MESSAGES).includes(result) : false;

  return (
    <section
      ref={sectionRef}
      className="section-pad relative overflow-hidden"
      style={{ background: 'var(--cinema-dark)', borderTop: '1px solid var(--cinema-border)' }}
    >
      {/* Decorative lights */}
      <div className="absolute top-4 left-0 right-0 flex justify-center gap-3 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{ background: i % 2 === 0 ? 'var(--cinema-red)' : 'var(--cinema-gold)' }}
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </div>

      <div className="max-w-3xl mx-auto px-5 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="font-ticket text-[10px] tracking-[0.6em] text-white/20 uppercase mb-2">
            ◆ Mini Game ◆
          </div>
          <h2 className="display-md text-white mb-1">
            SLOT MÁY TÌNH YÊU
          </h2>
          <p className="font-ticket text-xs text-white/25 tracking-wider">
            Quay để nhận lời chúc đặc biệt từ vũ trụ 🎰
          </p>
        </motion.div>

        {/* Machine body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={visible ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="relative mx-auto"
          style={{ maxWidth: 480 }}
        >
          {/* Machine frame */}
          <div
            className="p-6 md:p-8"
            style={{
              background: 'linear-gradient(180deg, #1f1f1f 0%, #141414 100%)',
              border: '2px solid var(--cinema-border)',
              borderTop: '3px solid var(--cinema-red)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            {/* Header display */}
            <div
              className="text-center py-2 px-4 mb-6"
              style={{ background: 'var(--cinema-black)', border: '1px solid #1a1a1a' }}
            >
              <div className="font-ticket text-xs text-white/20 tracking-[0.4em]">
                {spinning ? '>>> QUAY <<<' : spins === 0 ? 'NHẤN ĐỂ QUAY' : `LẦN QUAY #${spins}`}
              </div>
            </div>

            {/* Reels */}
            <div className="flex justify-center gap-3 md:gap-4 mb-6">
              {reels.map((sym, i) => (
                <Reel
                  key={i}
                  spinning={spinning}
                  targetSymbol={sym}
                  delay={i * 150}
                />
              ))}
            </div>

            {/* WIN flash */}
            <AnimatePresence>
              {showResult && isWin && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-3 px-4 mb-4"
                  style={{ background: 'rgba(229,9,20,0.15)', border: '1px solid rgba(229,9,20,0.5)' }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 0.5, repeat: 3 }}
                    className="font-ticket text-sm font-bold tracking-wider"
                    style={{ color: 'var(--cinema-red)' }}
                  >
                    🎉 BIG WIN!
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Result message */}
            <AnimatePresence>
              {showResult && result && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-center mb-5 px-2"
                >
                  <p className="font-ticket text-sm text-white/70 leading-relaxed">
                    {result}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Spin button */}
            <button
              onClick={spin}
              disabled={spinning}
              className="w-full py-4 font-ticket tracking-[0.3em] uppercase text-sm transition-all disabled:cursor-not-allowed"
              style={{
                background: spinning
                  ? 'rgba(229,9,20,0.3)'
                  : 'var(--cinema-red)',
                color: 'white',
                border: 'none',
                cursor: spinning ? 'not-allowed' : 'pointer',
              }}
            >
              {spinning ? (
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                >
                  ⟳ ĐANG QUAY...
                </motion.span>
              ) : (
                '🎰 QUAY NGAY'
              )}
            </button>
          </div>

          {/* Bottom base */}
          <div
            className="h-4 mx-4"
            style={{ background: '#111', border: '1px solid var(--cinema-border)', borderTop: 'none' }}
          />
          <div
            className="h-3 mx-8"
            style={{ background: '#0a0a0a', border: '1px solid var(--cinema-border)', borderTop: 'none' }}
          />
        </motion.div>

        {/* Symbol guide */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <div className="font-ticket text-[10px] tracking-[0.4em] text-white/15 uppercase mb-3">
            BẢNG THƯỞNG
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {SYMBOLS.map((sym) => (
              <div
                key={sym}
                className="flex items-center gap-1.5 px-3 py-1.5"
                style={{ background: 'var(--cinema-card)', border: '1px solid var(--cinema-border)' }}
              >
                <span className="text-sm">{sym}{sym}{sym}</span>
                <span className="font-ticket text-[9px] text-white/20">= WIN</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
