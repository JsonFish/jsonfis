import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer";
import NoiseBg from "@/components/NoiseBg";

export const metadata: Metadata = {
  title: "Json's Blog",
  description: "个人博客 - Json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <NoiseBg className="fixed top-0 left-0 -z-10" />
        <Header />
        <main className="pt-20 min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
