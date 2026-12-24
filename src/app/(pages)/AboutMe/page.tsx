"use client";

import { Fragment } from "react";
import { useLang } from "@/components/lang-provider";
import PageNav from "@/components/page-nav";
import { EMAIL } from "@/constants/contact";
import { handleCopyEmail } from "@/utils/copyEmail";
import { commonMotion, staggerMotion } from "@/motions/common-motions";
import { motion } from "framer-motion";

// 배경으로 칠해서 문구가 여러 줄로 넘어가도 밑줄이 유지된다
const Mark = ({ children }: { children: React.ReactNode }) => (
  <span className="font-semibold box-decoration-clone bg-[linear-gradient(#baffda,#baffda)] bg-no-repeat bg-bottom bg-[length:100%_10px]">
    {children}
  </span>
);

// 문장 배열을 하나의 문단으로 이어 붙인다 (좌측 정렬, 자연 줄바꿈)
const Lines = ({ lines }: { lines: React.ReactNode[] }) => (
  <>
    {lines.map((line, i) => (
      <Fragment key={i}>
        {line}
        {i < lines.length - 1 && " "}
      </Fragment>
    ))}
  </>
);

const KEYWORDS = [
  "React · TypeScript · Next.js",
  "접근성 · 시맨틱 마크업",
  "Claude Code 워크플로우 자동화",
  "1인 사업 운영 (EverAfter Films)",
];

const CONTACTS = [
  { label: "GitHub", href: "https://github.com/Sienna98" },
  { label: "Velog", href: "https://velog.io/@tldms0827/posts" },
];

const PARAGRAPHS: React.ReactNode[][] = [
  [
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

const KEYWORDS_EN = [
  "React · TypeScript · Next.js",
  "Accessibility · Semantic markup",
  "Claude Code workflow automation",
  "Solo business (EverAfter Films)",
];

const PARAGRAPHS_EN: React.ReactNode[][] = [
  [
    <>
      I started out in web publishing in 2021, and since 2023 I have worked on
      the <Mark>KOLON MALL</Mark> front end at Purple I/O.
    </>,
    "From the full renewal to the home page, product detail, Sale and My Page redesigns, and day-to-day operations,",
    "I have been responsible for one service for nearly four years, building with React, TypeScript and Next.js.",
  ],
  [
    <>
      During the renewal, I applied CSR, SSR and RSC where each fit best and{" "}
      <Mark>improved page load speed by 20%</Mark>.
    </>,
    <>
      I also moved HBS (Java) based screens to React,{" "}
      <Mark>cutting maintenance time in half</Mark>.
    </>,
    "Thanks to my publishing background, accessibility and semantic markup are my defaults,",
    "and when an incident happens, I see my job as going all the way through the postmortem and preventing a recurrence.",
  ],
  [
    "Since 2026, I have focused on automating repetitive development work with AI.",
    <>
      I built <Mark>KOP-Workflow</Mark>, a workflow based on Claude Code,
    </>,
    "which connects issue analysis, implementation, testing and MRs in a single flow.",
    "Today about 22 people in 6 squads use it, and it even runs unattended overnight (Night mode).",
    <>
      The project won <Mark>1st place in our company AX awards</Mark>.
    </>,
    <>
      On my own time, I run <Mark>EverAfter Films</Mark>, a product that grew
      out of making my own wedding video with AI,
    </>,
    "handling everything from planning to payment and delivery by myself.",
  ],
  [
    "I don't stop at building screens. I also build tools that change how a team works.",
    <>
      Just as <Mark>KOP-Workflow</Mark> spread beyond my own squad to others,
    </>,
    "I want to keep making things that lighten my colleagues' work.",
  ],
];

const AboutMePage = () => {
  const { lang, t } = useLang();

  return (
    <article className="lg:p-8 min-w-[375px] w-full lg:h-full flex justify-center items-center">
      <motion.div
        className="bg-white w-full md:w-[768px] flex flex-col px-7 py-10 mb-[100px] md:mb-[0px] md:px-14 md:py-12 lg:shadow-lg gap-8 text-left"
        variants={staggerMotion}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
      >
        {/* 헤더: 프로필 + 이름 · 직함 · 한 줄 소개 · 링크 */}
        <motion.div
          variants={commonMotion}
          className="flex flex-col sm:flex-row sm:items-center gap-5"
        >
          <div className="w-24 h-24 shrink-0 rounded-full bg-[#f3faf6] overflow-hidden flex items-end justify-center">
            <img
              src="/images/sieun-profile.jpg"
              alt={t("이시은 프로필", "Portrait of Si-eun Lee")}
              width="96"
              height="96"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-tight">
              {t("이시은", "Si-eun Lee")}
            </h1>
            <div className="text-sm text-[#969696] mt-0.5">
              Front-end Developer ·{" "}
              {t("퍼플아이오 / 코오롱몰", "Purple I/O / KOLON MALL")}
            </div>
            <p className="text-sm leading-6 mt-2 break-keep">
              {t(
                "코오롱몰을 4년 가까이 맡아 온 프론트엔드 개발자. 지금은 팀의 일하는 방식을 바꾸는 도구를 만듭니다.",
                "Front-end developer on KOLON MALL for nearly four years, now building tools that change how the team works.",
              )}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm mt-2">
              {CONTACTS.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969696] border-b border-gray-400"
                >
                  {c.label} ↗
                </a>
              ))}
              <button
                type="button"
                onClick={() => handleCopyEmail(EMAIL, lang)}
                className="text-[#969696] border-b border-gray-400"
              >
                {t("Email 복사", "Copy email")}
              </button>
            </div>
          </div>
        </motion.div>

        {/* 키워드 칩 */}
        <motion.ul variants={commonMotion} className="flex flex-wrap gap-1.5">
          {t(KEYWORDS, KEYWORDS_EN).map((k) => (
            <li
              key={k}
              className="text-xs font-medium rounded-full bg-[#e4f7ec] text-[#2f9a62] px-2.5 py-1 break-keep"
            >
              {k}
            </li>
          ))}
        </motion.ul>

        {/* 본문 */}
        <div className="flex flex-col gap-5">
          {t(PARAGRAPHS, PARAGRAPHS_EN).map((lines, i) => (
            <motion.p
              key={i}
              variants={commonMotion}
              className="break-keep text-sm leading-7 text-[#333]"
            >
              <Lines lines={lines} />
            </motion.p>
          ))}
        </div>

        <motion.div variants={commonMotion}>
          <PageNav />
        </motion.div>
      </motion.div>
    </article>
  );
};

export default AboutMePage;
