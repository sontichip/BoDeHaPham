import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { OrderHistoryModal } from "@/components/layout/OrderHistoryModal";
import { FloatingContact } from "@/components/layout/FloatingContact";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sontichip.github.io/BoDeHaPham";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bồ Đề Art — Nghệ Thuật Xương Lá Bồ Đề Cao Cấp",
    template: "%s — Bồ Đề Art",
  },
  description:
    "Tác phẩm xương lá bồ đề thủ công cao cấp. Thư pháp, lá con giáp mạ vàng 24K, tranh để bàn, tranh treo tường. Chế tác tại cố đô Hoa Lư.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Bồ Đề Art",
    title: "Bồ Đề Art — Nghệ Thuật Xương Lá Bồ Đề Cao Cấp",
    description:
      "Tác phẩm xương lá bồ đề thủ công cao cấp. Đặt hàng COD toàn quốc, kiểm tra trước khi thanh toán.",
    images: [
      {
        url: `${SITE_URL}/images/products/tranh-treo-tuong-mandala-chu-phuc.jpg`,
        width: 1200,
        height: 630,
        alt: "Bồ Đề Art — Nghệ Thuật Xương Lá Bồ Đề",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-stone-50 text-stone-900 min-h-screen flex flex-col antialiased font-sans selection:bg-amber-100 selection:text-amber-900">
        <Navbar />
        <CartDrawer />
        <OrderHistoryModal />

        {/* Padding-top bù cho Navbar + Announcement Bar (~104px) */}
        <main className="flex-1 pt-[104px]">{children}</main>

        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
