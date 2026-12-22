"use client";

import { commonMotion, staggerMotion } from "@/motions/common-motions";
import { motion } from "framer-motion";

const Mark = ({ children }: { children: React.ReactNode }) => (
  <span className="relative inline">
    <span className="z-10 relative font-semibold">{children}</span>
    <span className="absolute bottom-0 left-0 h-[10px] bg-[#baffda] w-full" />
  </span>
);

const AboutMePage = () => {
  return (
    <article className="lg:p-8 min-w-[375px] w-full lg:h-full flex justify-center items-center">
      <motion.div
        className="bg-white w-full md:w-[768px] flex flex-col justify-center items-center px-7 py-10 mb-[100px] md:mb-[0px] md:px-14 md:py-12 lg:shadow-lg gap-7 text-center"
        variants={staggerMotion}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
      >
        <motion.div variants={staggerMotion}>
          <img
            src="/images/sieun-profile.jpg"
            alt="profile"
            width="200"
            height="200"
          />
        </motion.div>

        <motion.p
          variants={commonMotion}
          className="whitespace-pre-wrap break-keep text-sm leading-7"
        >
          안녕하세요, 프론트엔드 개발자 이시은입니다.
          <br />
          2021년 웹 퍼블리싱으로 시작해 2023년부터 퍼플아이오에서{" "}
          <Mark>코오롱몰(KOLON MALL)</Mark> 프론트엔드를 맡고 있습니다.
          <br />
          React · TypeScript · Next.js로 전체 리뉴얼부터 상품 상세 · 세일 개편,
          일상 운영까지 4년 가까이 한 서비스를 책임지며{" "}
          <Mark>530여 건의 MR</Mark>을 머지했습니다.
        </motion.p>

        <motion.p
          variants={commonMotion}
          className="whitespace-pre-wrap break-keep text-sm leading-7"
        >
          리뉴얼 때는 CSR · SSR · RSC를 나눠 적용해{" "}
          <Mark>페이지 로딩 속도를 20% 개선</Mark>했고, HBS(Java) 기반 화면을
          React로 옮겨 <Mark>유지보수 시간을 절반으로</Mark> 줄였습니다.
          <br />
          퍼블리싱 경험 덕분에 접근성과 시맨틱 마크업을 기본으로 생각하고,
          <br />
          장애가 나면 회고를 남기고 재발 방지까지 끝내는 것을 제 일의 범위로
          봅니다.
        </motion.p>

        <motion.p
          variants={commonMotion}
          className="whitespace-pre-wrap break-keep text-sm leading-7"
        >
          2026년부터는 반복되는 개발 과정을 AI로 자동화하는 데 집중했습니다.
          <br />
          Claude Code 기반 워크플로우 <Mark>KOP-Workflow</Mark>를 직접 만들어
          이슈 분석부터 구현 · 테스트 · MR까지 한 흐름으로 묶었고,
          <br />
          지금은 5개 파트 11명이 쓰며 야간 무인 실행(Night 모드)까지 운영
          중입니다. 이 프로젝트로 <Mark>사내 AX 대상(1등)</Mark>을 받았습니다.
          <br />
          개인적으로는 제 결혼식 영상을 AI로 만든 경험을 상품화한{" "}
          <Mark>EverAfter Films</Mark>를 운영하며 기획부터 결제 · 납품까지 혼자
          해보고 있습니다.
        </motion.p>

        <motion.p
          variants={commonMotion}
          className="whitespace-pre-wrap break-keep text-sm leading-7"
        >
          화면을 잘 만드는 것만큼, 팀이 더 빨리 만들 수 있게 하는 일을
          좋아합니다.
          <br />
          사용자 경험과 개발 속도를 같이 끌어올리는 프론트엔드 개발자로 계속
          성장하겠습니다.
        </motion.p>
      </motion.div>
    </article>
  );
};

export default AboutMePage;
