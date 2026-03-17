'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden py-14"
      style={{ background: 'var(--cinema-black)', borderTop: '1px solid var(--cinema-border)' }}
    >
      {/* Film strip top */}
      <div className="absolute top-0 left-0 right-0 flex items-center gap-2 px-4 py-1.5 overflow-hidden"
        style={{ background: 'rgba(10,10,10,0.8)' }}>
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="flex-shrink-0"
            style={{ width: '16px', height: '10px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '2px' }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-5 md:px-12 pt-4">
        <div className="text-center mb-10">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <div className="font-ticket text-[10px] tracking-[0.8em] text-white/15 uppercase mb-2">
              A PRODUCTION BY
            </div>
            <div
              className="font-ticket font-bold tracking-[0.3em] text-2xl"
              style={{ color: 'var(--cinema-red)' }}
            >
              L'AMOUR PICTURES
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <div
              className="font-ticket text-[9px] tracking-[0.6em] text-white/20 uppercase mb-1"
            >
              FOREVER & A DAY
            </div>
            <div className="heading-serif text-xl text-white/40 italic">
              Anh Khôi & Minh Châu · 30.05.2026
            </div>
          </motion.div>

          {/* Divider */}
          <div className="w-24 h-px mx-auto mb-8" style={{ background: 'var(--cinema-red)' }} />

          {/* Social links - L'amour */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="font-ticket text-[10px] tracking-[0.5em] text-white/15 uppercase mb-4">
              ĐƯỢC TẠO BỞI
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://www.lamour.com.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="font-ticket text-xs tracking-wider text-white/30 hover:text-white transition-colors"
              >
                🌐 lamour.com.vn
              </a>
              <a
                href="https://www.tiktok.com/@lamourlink"
                target="_blank"
                rel="noopener noreferrer"
                className="font-ticket text-xs tracking-wider text-white/30 hover:text-white transition-colors"
              >
                ✦ TikTok: @lamourlink
              </a>
              <a
                href="https://www.instagram.com/lamourlink/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-ticket text-xs tracking-wider text-white/30 hover:text-white transition-colors"
              >
                📷 Instagram: @lamourlink
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61579532994773"
                target="_blank"
                rel="noopener noreferrer"
                className="font-ticket text-xs tracking-wider text-white/30 hover:text-white transition-colors"
              >
                👤 Facebook: L'Amour
              </a>
            </div>
          </motion.div>

          {/* Credits */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-ticket text-[10px] tracking-[0.3em] text-white/10 uppercase"
          >
            © {currentYear} L'Amour Pictures · All Rights Reserved · Made with ❤️
          </motion.div>
        </div>

        {/* End credits scroll - just a few lines */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center space-y-1"
        >
          {[
            { role: 'Directed by', name: 'Ông Tơ Bà Nguyệt' },
            { role: 'Produced by', name: "L'Amour Pictures" },
            { role: 'Starring', name: 'Vũ Anh Khôi & Nguyễn Minh Châu' },
            { role: 'Music by', name: 'The Sound of Love' },
            { role: 'A Film About', name: 'Forever & A Day' },
          ].map((c) => (
            <div key={c.role} className="flex justify-center gap-4">
              <span className="font-ticket text-[10px] text-white/10 w-28 text-right">{c.role}</span>
              <span className="font-ticket text-[10px] text-white/20">{c.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}
