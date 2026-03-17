import type { Metadata } from "next";
import { Bebas_Neue, Playfair_Display, Inter, Oswald } from "next/font/google";
import "./globals.css";

// Bebas Neue: Latin-only, used for pure-English large display titles
const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-display-en",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
});

// Oswald: supports full Vietnamese — used for ALL display headings & UI labels
const oswald = Oswald({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FOREVER & A DAY — Anh Khôi & Minh Châu | 30.05.2026",
  description:
    "A L'Amour Pictures Presents: FOREVER & A DAY — Buổi công chiếu lớn nhất năm 2026. Anh Khôi & Minh Châu. 30 tháng 05 năm 2026.",
  openGraph: {
    title: "FOREVER & A DAY — Anh Khôi & Minh Châu",
    description: "The Grand Premiere · 30.05.2026 · Gem Center Convention",
    images: ["/14.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${bebasNeue.variable} ${playfairDisplay.variable} ${inter.variable} ${oswald.variable} antialiased`}
        // --font-display = Oswald (Vietnamese), --font-display-en = Bebas Neue (Latin only)
      >
        {children}
      </body>
    </html>
  );
}
