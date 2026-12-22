"use client";

import { Fragment } from "react";
import { commonMotion, staggerMotion } from "@/motions/common-motions";
import { motion } from "framer-motion";

const Mark = ({ children }: { children: React.ReactNode }) => (
  <span className="relative inline">
    <span className="z-10 relative font-semibold">{children}</span>
    <span className="absolute bottom-0 left-0 h-[10px] bg-[#baffda] w-full" />
  </span>
);

// 데스크톱(md 이상)에서는 문장마다 줄을 바꾸고, 모바일에서는 문단이 자연스럽게 흐르도록 한다.
const Lines = ({ lines }: { lines: React.ReactNode[] }) => (
  <>
    {lines.map((line, i) => (
      <Fragment key={i}>
        {line}
        {i < lines.length - 1 && (
          <>
            {" "}
            <br className="hidden md:inline" />
          </>
        )}
      </Fragment>
    ))}
  </>
);

const PARAGRAPHS: React.ReactNode[][] = [
  [
    "안녕하세요, 프론트엔드 개발자 이시은입니다.",
    <>
      2021년 웹 퍼블리싱으로 시작해 2023년부터 퍼플아이오에서{" "}
      <Mark>코오롱몰(KOLON MALL)</Mark> 프론트엔드를 맡고 있습니다.
    </>,
    "전체 리뉴얼부터 홈메인, 상품상세, 세일개편, 마이페이지개편, 일상 운영까지",
    "React · TypeScript · Next.js로 개발하며 4년 가까이 한 서비스를 책임지고 있습니다.",
  ],
  [
    <>
      리뉴얼 때는 CSR · SSR · RSC를 나눠 적용해{" "}
      <Mark>페이지 로딩 속도를 20% 개선</Mark>했고,
    </>,
    <>
      HBS(Java) 기반 화면을 React로 옮겨{" "}
      <Mark>유지보수 시간을 절반으로</Mark> 줄였습니다.
    </>,
    "퍼블리싱 경험 덕분에 접근성과 시맨틱 마크업을 기본으로 생각하고,",
    "장애가 나면 회고를 남기고 재발 방지까지 끝내는 것을 제 일의 범위로 봅니다.",
  ],
  [
    "2026년부터는 반복되는 개발 과정을 AI로 자동화하는 데 집중했습니다.",
    <>
      Claude Code 기반 워크플로우 <Mark>KOP-Workflow</Mark>를 직접 만들어
    </>,
    "이슈 분석부터 구현 · 테스트 · MR까지 한 흐름으로 묶었고,",
    "지금은 6개 스쿼드 약 22명이 쓰며 야간 무인 실행(Night 모드)까지 운영 중입니다.",
    <>
      이 프로젝트로 <Mark>사내 AX 대상(1등)</Mark>을 받았습니다.
    </>,
    <>
      개인적으로는 결혼식 영상을 AI로 만든 경험을 상품화한{" "}
      <Mark>EverAfter Films</Mark>를 운영하며,
    </>,
    "기획부터 결제 · 납품까지 혼자 해보고 있습니다.",
  ],
  [
    "화면을 만드는 데서 멈추지 않고, 팀이 일하는 방식을 바꾸는 도구까지 만듭니다.",
    <>
      <Mark>KOP-Workflow</Mark>가 제 스쿼드를 넘어 다른 스쿼드까지 퍼진 것처럼,
    </>,
    "제가 만든 것이 동료의 일을 덜어주는 경험을 계속 쌓아가겠습니다.",
  ],
];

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

        {PARAGRAPHS.map((lines, i) => (
          <motion.p
            key={i}
            variants={commonMotion}
            className="break-keep text-sm leading-7"
          >
            <Lines lines={lines} />
          </motion.p>
        ))}
      </motion.div>
    </article>
  );
};

export default AboutMePage;
