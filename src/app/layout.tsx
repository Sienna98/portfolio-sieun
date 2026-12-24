import type { Metadata } from "next";
import { Figtree } from "next/font/google";

import DesktopSideBar from "@/components/desktop-side-bar";
import FloatingButton from "@/components/floating-button";
import LangProvider from "@/components/lang-provider";
import LangFlashGuard from "@/components/lang-flash-guard";
import MotionProvider from "@/components/motion-provider";
import { ToastContainer } from "react-toastify";
import "../styles/globals.css";

const figTree = Figtree({ subsets: ["latin"] });

const SITE_URL = "https://sieun-portfolio.netlify.app";
const DESCRIPTION =
  "Front-end Developer 이시은 · 커머스 4년, 지금은 AX로 팀의 개발 방식을 바꿉니다.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "이시은 포트폴리오 · Front-end Developer",
    template: "%s · 이시은 포트폴리오",
  },
  description: DESCRIPTION,
  openGraph: {
    title: "이시은 포트폴리오 · Front-end Developer",
    description: DESCRIPTION,
    url: SITE_URL,
    type: "website",
    locale: "ko_KR",
    images: [{ url: "/images/thumbnail.png", width: 2866, height: 1788 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <LangFlashGuard />
      </head>
      <body className={`${figTree.className}`}>
        <MotionProvider>
          <LangProvider>
            <DesktopSideBar>{children}</DesktopSideBar>
            <FloatingButton />
          </LangProvider>
        </MotionProvider>
        <ToastContainer />
      </body>
    </html>
  );
}
