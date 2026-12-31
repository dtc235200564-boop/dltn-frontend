import type { Metadata } from "next";
import { Noto_Sans, Noto_Sans_Lao } from "next/font/google";
import "./globals.css";
import "./travel-styles.css";
import PageTransition from "./components/PageTransition";

const notoSans = Noto_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-vietnamese",
});

const notoSansLao = Noto_Sans_Lao({
  subsets: ["lao"],
  variable: "--font-lao",
});

export const metadata: Metadata = {
  title: "Du lịch Thái Nguyên",
  description: "Website thử nghiệm tiếng Việt và tiếng Lào",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${notoSans.variable} ${notoSansLao.variable}`}>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}