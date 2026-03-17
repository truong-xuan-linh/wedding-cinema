# 🎬 FOREVER & A DAY — Wedding Cinema Premiere

> **A L'Amour Pictures Presents** · Mẫu thiệp cưới online theo phong cách Netflix / Điện ảnh

---

## Demo

Mở trình duyệt và truy cập: `http://localhost:3000`

Thêm tên khách mời vào URL: `http://localhost:3000?guest=Nguyễn Văn A`

---

## Tính năng

| Tính năng | Mô tả |
|-----------|-------|
| 🎬 **Cinema Intro** | Màn mở đầu đếm ngược phim (5-4-3-2-1), màn hình mở ra như rạp chiếu phim, tiết lộ poster phim hoành tráng |
| 🎭 **Hero Section** | Banner phong cách Netflix, carousel ảnh tự động, hiển thị tên khách mời trong mục "STARRING" |
| 📺 **Seasons Timeline** | Câu chuyện tình yêu chia theo "Season" như series phim, autoplay 8 giây/season |
| ⏱️ **Showtime Countdown** | Đồng hồ đếm ngược đến ngày cưới với hiệu ứng flip, thiết kế vé rạp chiếu phim |
| 🖼️ **Photo Gallery** | Album ảnh kiểu Netflix row, lightbox fullscreen, điều hướng bằng phím mũi tên |
| 💌 **Lời Nhắn** | Thông điệp cô dâu & chú rể, toggle giữa hai người với portrait + biography |
| 📍 **Lịch Chiếu** | Lịch trình buổi lễ & tiệc cưới theo dạng "Screening Schedule" |
| 🎰 **Slot Machine** | Mini game quay số nhận lời chúc may mắn, hiệu ứng đèn rạp chiếu bóng |
| ✍️ **Sổ Lưu Bút** | Review & Rating 5 sao như đánh giá phim, ticker live scrolling |
| 🎵 **Nhạc Nền** | Audio player ẩn ở góc dưới với thanh điều chỉnh âm lượng |
| 🔗 **Custom Link** | `?guest=TênKhách` — tên hiện trong mục "STARRING" ở hero banner |
| 📱 **Responsive** | Tối ưu cho cả mobile & desktop, hỗ trợ đầy đủ Unicode tiếng Việt |
| 🎞️ **Film Grain** | Hiệu ứng nhiễu phim thực tế được render qua CSS animation |

---

## Thiết kế

- **Theme**: Dark Mode hoàn toàn, phong cách Netflix/Cinema
- **Màu sắc chủ đạo**: `#E50914` (Netflix Red) · `#C8A84B` (Cinema Gold) · `#0f0f0f` (Cinema Black)
- **Typography**:
  - Display: **Bebas Neue** — tiêu đề lớn, bold
  - Heading: **Playfair Display** — italic, sang trọng
  - Body: **Inter** — đọc dễ, hỗ trợ tiếng Việt
  - Mono: **Courier Prime** — ticket, label, metadata
- **Hiệu ứng**: Film grain, scanlines, vignette, curtain open, flip countdown, parallax scroll

---

## Cài Đặt & Chạy

```bash
# Clone hoặc vào thư mục dự án
cd wedding-cinema

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build production
npm run build
npm start
```

---

## Cấu Trúc Dự Án

```
wedding-cinema/
├── public/
│   ├── 1.webp → 20.webp        # Ảnh cưới
│   └── background-music.mp3    # Nhạc nền
├── src/
│   ├── app/
│   │   ├── globals.css         # CSS toàn cục, Cinema theme
│   │   ├── layout.tsx          # Root layout + fonts
│   │   └── page.tsx            # Entry point (đọc ?guest= param)
│   ├── components/
│   │   ├── MainContent.tsx     # Orchestrator: intro → main
│   │   ├── CinemaIntro.tsx     # Màn mở đầu countdown + curtain
│   │   ├── NavBar.tsx          # Fixed header (sticky khi scroll)
│   │   ├── HeroSection.tsx     # Netflix-style hero banner
│   │   ├── SeasonTimeline.tsx  # Câu chuyện tình yêu theo Season
│   │   ├── Countdown.tsx       # Showtime countdown (flip clock)
│   │   ├── PhotoGallery.tsx    # Album ảnh + lightbox
│   │   ├── LoveMessage.tsx     # Thông điệp cô dâu & chú rể
│   │   ├── WeddingDetails.tsx  # Lịch trình buổi lễ
│   │   ├── SlotMachineGame.tsx # Mini game slot máy tình yêu
│   │   ├── Guestbook.tsx       # Sổ lưu bút + rating
│   │   ├── BackgroundMusic.tsx # Trình phát nhạc nền
│   │   └── Footer.tsx          # Credits cuối phim
│   └── lib/
│       └── weddingData.ts      # Mock data: cặp đôi, lịch, story, reviews
└── README.md
```

---

## Custom Link cho Khách Mời

```
https://your-domain.com?guest=Tên+Khách+Mời
```

Ví dụ:
- `?guest=Anh Tuấn` → Hiển thị **"STARRING: Anh Tuấn"** ở hero banner
- `?guest=Gia đình Bác Hai` → Hiển thị **"STARRING: Gia đình Bác Hai"**

---

## Tuỳ Chỉnh Dữ Liệu

Chỉnh sửa file `src/lib/weddingData.ts`:

```typescript
export const weddingData = {
  groom: { name: "...", fullName: "...", ... },
  bride: { name: "...", fullName: "...", ... },
  wedding: {
    dateISO: "2026-05-30T10:00:00",  // Ngày cưới
    ...
  },
  seasons: [...],   // Câu chuyện tình yêu
  reviews: [...],   // Lời chúc mẫu
  photos: [...],    // Album ảnh
}
```

---

## Stack Công Nghệ

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Framer Motion](https://www.framer-motion.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript
- **Fonts**: Google Fonts (Bebas Neue, Playfair Display, Inter, Courier Prime)

---

## Credit

Thiết kế & phát triển bởi **L'Amour** 💌

- 🌐 [lamour.com.vn](https://www.lamour.com.vn)
- 🎵 [TikTok: @lamourlink](https://www.tiktok.com/@lamourlink)
- 📷 [Instagram: @lamourlink](https://www.instagram.com/lamourlink/)
- 👤 [Facebook: L'Amour](https://www.facebook.com/profile.php?id=61579532994773)

---

*"Một câu chuyện tình yêu. Một đời không quên."*
