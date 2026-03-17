'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '@/lib/weddingData';

type Review = {
  id: number;
  name: string;
  stars: number;
  title: string;
  review: string;
  date: string;
  badge: string;
};

function StarRating({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type={onChange ? 'button' : undefined}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => onChange && setHovered(star)}
          onMouseLeave={() => onChange && setHovered(null)}
          className={onChange ? 'cursor-pointer' : 'cursor-default'}
          disabled={!onChange}
        >
          <span
            className="text-lg md:text-xl transition-all"
            style={{
              color: star <= (hovered ?? value) ? 'var(--cinema-gold)' : '#2a2a2a',
              textShadow: star <= (hovered ?? value) ? '0 0 8px rgba(200,168,75,0.5)' : 'none',
              filter: star <= (hovered ?? value) ? 'drop-shadow(0 0 4px rgba(200,168,75,0.5))' : 'none',
            }}
          >
            ★
          </span>
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review, index, visible }: { review: Review; index: number; visible: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06 + 0.3 }}
      className="cinema-card p-4 md:p-5"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center font-ticket text-sm font-bold flex-shrink-0"
              style={{ background: 'rgba(229,9,20,0.2)', border: '1px solid rgba(229,9,20,0.4)', color: 'var(--cinema-red)' }}
            >
              {review.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="font-ticket text-xs text-white font-bold tracking-wide">{review.name}</div>
              <span
                className="font-ticket text-[9px] tracking-[0.2em] uppercase px-1.5 py-0.5"
                style={{ background: 'rgba(200,168,75,0.1)', color: 'var(--cinema-gold)', border: '1px solid rgba(200,168,75,0.2)' }}
              >
                {review.badge}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <StarRating value={review.stars} />
          <div className="font-ticket text-[10px] text-white/20 mt-0.5">{review.date}</div>
        </div>
      </div>

      <div className="font-ticket text-xs text-white/60 font-bold mb-1.5 tracking-wide">
        "{review.title}"
      </div>
      <p className="text-xs text-white/45 leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
        {review.review}
      </p>
    </motion.div>
  );
}

export default function Guestbook() {
  const [visible, setVisible] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(weddingData.reviews);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [stars, setStars] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));

    const newReview: Review = {
      id: Date.now(),
      name: name.trim(),
      stars,
      title: title.trim() || 'Tuyệt vời!',
      review: text.trim(),
      date: 'Vừa xong',
      badge: 'Guest',
    };

    setReviews((prev) => [newReview, ...prev]);
    setName('');
    setTitle('');
    setText('');
    setStars(5);
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }, [name, title, text, stars]);

  // Ticker messages
  const tickerItems = [...reviews, ...reviews];

  return (
    <section
      ref={sectionRef}
      id="guestbook"
      className="section-pad relative overflow-hidden"
      style={{ background: 'var(--cinema-panel)' }}
    >
      {/* Red top border */}
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'var(--cinema-red)' }} />

      <div className="max-w-6xl mx-auto px-5 md:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="font-ticket text-[10px] tracking-[0.6em] text-white/20 uppercase mb-2">
            ◆ Audience Reviews ◆
          </div>
          <h2 className="display-md text-white mb-1">
            SỔ LƯU BÚT
          </h2>
          <p className="font-ticket text-[11px] text-white/25 tracking-wider">
            Để lại lời chúc như một lời review phim — thang điểm 5 sao cho tình yêu của họ
          </p>
        </motion.div>

        {/* Aggregate score */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 p-5"
          style={{ background: 'var(--cinema-card)', border: '1px solid var(--cinema-border)' }}
        >
          <div className="text-center">
            <div
              className="font-ticket font-bold leading-none mb-1"
              style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 10vw, 5rem)', color: 'var(--cinema-gold)' }}
            >
              5.0
            </div>
            <StarRating value={5} />
            <div className="font-ticket text-[10px] text-white/20 mt-1 tracking-wider">
              {reviews.length} LỜI CHÚC
            </div>
          </div>
          <div
            className="w-px h-16 hidden sm:block"
            style={{ background: 'var(--cinema-border)' }}
          />
          <div className="text-center">
            <div className="font-ticket text-[10px] tracking-[0.4em] text-white/20 uppercase mb-1">CHỨNG NHẬN</div>
            <div className="font-ticket text-sm text-white font-bold tracking-wider mb-1">
              ❤️ PERFECT LOVE STORY
            </div>
            <div className="font-ticket text-[11px] text-white/30">
              Mặc định là 5 sao — vì tình yêu của họ không thể cho điểm thấp hơn
            </div>
          </div>
        </motion.div>

        {/* Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ delay: 0.25 }}
          className="mb-10 overflow-hidden py-2"
          style={{ borderTop: '1px solid var(--cinema-border)', borderBottom: '1px solid var(--cinema-border)' }}
        >
          <div className="ticker-track">
            {tickerItems.map((r, i) => (
              <span
                key={`${r.id}-${i}`}
                className="inline-flex items-center gap-2 mr-10 flex-shrink-0"
              >
                <span className="font-ticket text-[11px] font-bold" style={{ color: 'var(--cinema-gold)' }}>
                  ★ {r.name.toUpperCase()}:
                </span>
                <span className="font-ticket text-[11px] text-white/40">
                  {r.title}
                </span>
                <span className="text-white/15 mx-2">◆</span>
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Submit form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div className="cinema-card p-5 md:p-6">
              <div className="font-ticket text-[10px] tracking-[0.4em] text-white/20 uppercase mb-4">
                ✍ VIẾT REVIEW
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-10"
                  >
                    <div className="text-5xl mb-4">🎬</div>
                    <div className="font-ticket text-sm font-bold tracking-wider mb-1" style={{ color: 'var(--cinema-red)' }}>
                      REVIEW ĐÃ ĐƯỢC ĐĂNG!
                    </div>
                    <div className="font-ticket text-[11px] text-white/25 tracking-wider">
                      Cảm ơn bạn đã gửi lời chúc
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Star select */}
                    <div>
                      <label className="font-ticket text-[11px] tracking-[0.3em] uppercase text-white/25 block mb-2">
                        Điểm Đánh Giá (Mặc định ★★★★★)
                      </label>
                      <StarRating value={stars} onChange={setStars} />
                    </div>

                    <div>
                      <label className="font-ticket text-[11px] tracking-[0.3em] uppercase text-white/25 block mb-1.5">
                        Tên Của Bạn *
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nguyễn Văn A"
                        maxLength={60}
                        required
                        className="cinema-input"
                      />
                    </div>

                    <div>
                      <label className="font-ticket text-[11px] tracking-[0.3em] uppercase text-white/25 block mb-1.5">
                        Tiêu Đề Review
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Tuyệt vời, hoàn hảo, xúc động..."
                        maxLength={60}
                        className="cinema-input"
                      />
                    </div>

                    <div>
                      <label className="font-ticket text-[11px] tracking-[0.3em] uppercase text-white/25 block mb-1.5">
                        Lời Chúc *
                      </label>
                      <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Viết lời chúc của bạn cho cặp đôi..."
                        maxLength={300}
                        rows={4}
                        required
                        className="cinema-input resize-none"
                      />
                      <div className="font-ticket text-[10px] text-white/15 text-right mt-0.5">
                        {text.length}/300
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || !name.trim() || !text.trim()}
                      className="btn-red w-full justify-center py-3 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <motion.span
                          animate={{ opacity: [1, 0.4, 1] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        >
                          ĐANG GỬI...
                        </motion.span>
                      ) : (
                        '🎬 GỬI REVIEW'
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Reviews list */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="font-ticket text-[10px] tracking-[0.3em] uppercase text-white/25">
                {reviews.length} Reviews
              </div>
              <div className="flex items-center gap-1.5"
                style={{ background: 'rgba(229,9,20,0.15)', border: '1px solid rgba(229,9,20,0.4)', padding: '3px 8px' }}>
                <div className="w-1.5 h-1.5 rounded-full animate-pulse-red" style={{ background: 'var(--cinema-red)' }} />
                <span className="font-ticket text-[10px] tracking-[0.3em] text-white/50">LIVE</span>
              </div>
            </div>

            <div
              className="space-y-3 overflow-y-auto pr-1"
              style={{ maxHeight: '520px', scrollbarWidth: 'thin', scrollbarColor: '#E50914 transparent' }}
            >
              <AnimatePresence>
                {reviews.map((review, i) => (
                  <ReviewCard key={review.id} review={review} index={i} visible={visible} />
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
