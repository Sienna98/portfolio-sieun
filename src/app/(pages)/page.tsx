"use client";

import { useLang } from "@/components/lang-provider";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";

const INTRO =
  "Front-end Developer · 커머스 4년, 지금은 AX로 팀의 개발 방식을 바꿉니다.";
const INTRO_EN =
  "Front-end Developer · 4 years in commerce, now changing how my team builds with AX.";

const LINKS = [
  { label: "About me", href: "/AboutMe" },
  { label: "Projects", href: "/KopWorkflow" },
];

const Home = () => {
  const { t, withLang } = useLang();

  return (
    <MotionConfig reducedMotion="never">
      <div className="relative h-[100dvh] min-w-[375px] overflow-x-hidden p-[15px] md:p-[30px] lg:p-[5vh] figTree">
        <div className="block md:flex w-full h-full">
          <div className="w-full h-1/2 md:left md:w-1/2 md:h-full bg-[#58CE8F]"></div>
          <div className="w-full h-1/2 md:right md:w-1/2 md:h-full bg-[#f9f9f9]"></div>
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-auto max-w-[calc(100%-40px)]">
          <div className="leading-none select-none flex items-end gap-2">
            <motion.h1
              initial={{ x: -400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
            >
              <div className="font-extrabold text-[50px] md:text-[80px] lg:text-[180px]">
                SIEUN
              </div>
              <div className="font-semibold text-[50px] md:text-[80px] lg:text-[160px]">
                PORTFOLIO
              </div>
            </motion.h1>
            <motion.div
              initial={{ x: "100vw" }}
              animate={{ x: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="bg-[#58CE8F] rounded-full w-[22px] h-[22px] mb-[7px] md:w-[30px] md:h-[30px] md:mb-[10px] lg:w-[50px] lg:h-[50px] lg:mb-[20px]"
            />
          </div>
          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2, ease: "easeOut" }}
            className="absolute top-full left-0 md:static mt-4 md:mt-6 lg:mt-8 pl-1 md:pl-2 lg:pl-3 break-keep whitespace-nowrap"
          >
            <p className="hidden md:block md:text-base lg:text-lg text-[#333] leading-snug">
              {t(INTRO, INTRO_EN)}
            </p>
            <div className="md:hidden flex gap-4 text-[13px] font-semibold text-[#555]">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={withLang(l.href)}
                  className="hover:opacity-60 transition"
                >
                  {l.label} →
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default Home;
