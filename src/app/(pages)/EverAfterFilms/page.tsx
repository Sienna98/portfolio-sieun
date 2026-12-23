"use client";

import { everAfterData, everAfterStats } from "@/data/side-project-data";
import { commonMotion, staggerMotion } from "@/motions/common-motions";
import { motion } from "framer-motion";
import Image from "next/image";
import PageNav from "@/components/page-nav";

const LINKS = [
  { label: "Instagram @ever.after_films", href: "https://www.instagram.com/ever.after_films" },
  { label: "YouTube @wedding_video_everafter", href: "https://www.youtube.com/@wedding_video_everafter" },
  { label: "고객 입력 폼", href: "https://everafterfilms.vercel.app/form" },
];

const STEPS = [
  { no: "폼", label: "고객 입력", desc: "사진 · 이야기 50여 항목" },
  { no: "1", label: "캐릭터", desc: "생성 → 시트 → 승인" },
  { no: "2", label: "스토리보드", desc: "14장면 · 장면별 편집" },
  { no: "3", label: "이미지", desc: "장면별 승인 · 재생성" },
  { no: "4", label: "영상 + TTS", desc: "image-to-video · 나레이션" },
  { no: "5", label: "납품", desc: "다운로드 · 고객 전달" },
];

const EverAfterFilmsPage = () => {
  return (
    <article className="lg:px-8 lg:py-14 min-w-[375px] w-full flex justify-center items-center">
      <motion.div
        variants={staggerMotion}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        className="bg-white w-full pt-10 pb-[100px] md:pb-[80px] md:w-[768px] flex flex-col justify-center items-start lg:shadow-lg px-5 lg:px-10 gap-8"
      >
        <motion.div variants={commonMotion} className="w-full">
          <h3 className="text-4xl font-semibold w-full">EverAfter Films</h3>
          <div className="text-[#969696] mt-1">
            AI로 만드는 디즈니 스타일 웨딩 · 프로포즈 · 생일 영상 — 1인 사업
          </div>
        </motion.div>
        <motion.div variants={commonMotion}>
          <div className="font-medium">
            Founder / Full-stack
            <span className="text-[#969696] ml-1.5">
              - 기획 · 파이프라인 · 관리자 웹 · 운영 1인 (100%)
            </span>
          </div>
          <div className="mt-1 text-sm">
            2026.02 개발 시작 · 2026.04 - 현재 운영 (유료 주문 · 납품 중)
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#969696] border-b border-gray-400 break-keep"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={commonMotion}
          className="w-full rounded-xl bg-[#f3faf6] px-4 py-4 md:px-6 md:py-5"
        >
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-4">
            {everAfterStats.map((stat, idx) => (
              <li
                key={idx}
                className={`min-w-0 ${idx !== 0 ? "md:border-l md:border-[#d6eee0] md:pl-4" : ""}`}
              >
                <div className="font-bold tracking-tight text-xl md:text-2xl leading-tight break-keep">
                  {stat.value}
                </div>
                <div className="text-xs text-[#555] mt-1 break-keep leading-4">
                  {stat.label}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={staggerMotion}
          className="w-full flex flex-col justify-center items-center gap-8 text-center"
        >
          <motion.div
            variants={commonMotion}
            className="grid grid-cols-2 gap-3 w-full"
          >
            <Image
              src="/images/everafter-scene-1.jpg"
              alt="EverAfter Films 생성 장면 — 카페에서의 첫 만남"
              width={960}
              height={540}
              className="rounded-xl w-full h-auto"
              priority
            />
            <Image
              src="/images/everafter-scene-wedding.jpg"
              alt="EverAfter Films 생성 장면 — 결혼식 장면"
              width={960}
              height={540}
              className="rounded-xl w-full h-auto"
              priority
            />
          </motion.div>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {`제 결혼식 식전 영상을 AI로 직접 만들었는데, 식장에서 반응이 좋아 "이걸 상품으로 팔 수 있겠다"는 생각에서 시작했습니다.
고객이 두 사람의 사진과 이야기를 폼에 적어 보내면, 디즈니 픽사 스타일의 캐릭터와 14장면 스토리보드가 만들어지고,
장면마다 이미지와 영상, 나레이션이 붙어 2분 남짓의 영상이 됩니다.

처음에는 n8n 워크플로우 21개 노드와 텔레그램 승인 버튼으로 시작했습니다.
하지만 "이미지 N장을 한 번에 승인"하는 방식으로는 품질을 잡을 수 없어서,
장면마다 개별로 승인하고 피드백을 줄 수 있어야 했습니다.
그래서 Supabase에 주문 · 장면 상태 모델을 만들고, Next.js 관리자 페이지로 옮겼습니다.
지금은 생성 호출을 웹 API가 직접 하고, 주문부터 납품까지 한 화면에서 처리합니다.`}
          </motion.p>
          <motion.div variants={commonMotion} className="w-full">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-black">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube-nocookie.com/embed/videoseries?list=UUWSqrffPqMY8Y-H2vjcnfZA&rel=0"
                title="EverAfter Films 유튜브 채널 — 최신 납품 영상"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="text-[#969696] mt-2 text-xs text-center break-keep">
              완성 영상 — 유튜브 채널 업로드 목록이라 항상 최신 납품 영상부터
              재생됩니다
            </div>
          </motion.div>

          <motion.div variants={commonMotion} className="w-full text-left">
            <div className="text-xs font-semibold text-[#969696] mb-2">
              제작 파이프라인
            </div>
            <ol className="grid grid-cols-2 md:grid-cols-6 gap-2">
              {STEPS.map((s, idx) => (
                <li
                  key={idx}
                  className={`rounded-lg px-3 py-2.5 ${idx === 0 || idx === 5 ? "bg-[#f3faf6]" : "bg-white border border-gray-200"}`}
                >
                  <div className="text-[11px] font-semibold text-[#2f9a62]">
                    {s.no}
                  </div>
                  <div className="text-sm font-semibold break-keep">
                    {s.label}
                  </div>
                  <div className="text-[11px] text-[#777] break-keep leading-4 mt-0.5">
                    {s.desc}
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {`운영하면서 코드보다 프롬프트와 상태 설계에 시간을 더 썼습니다.
매 장면 얼굴이 달라지는 캐릭터 일관성 문제는 레퍼런스 이미지에서 캐릭터 시트까지 세 단계에 걸쳐 잡았고,
"이미지는 영상의 첫 프레임"이라는 규칙과 고정 장면 프롬프트로 결과 편차를 줄였습니다.
프로포즈 영상(2026.04), 아이 생일 영상(2026.09)은 웨딩 코드를 건드리지 않고 종류별 핸들러 파일만 추가하는 구조로 늘렸습니다.`}
          </motion.p>
          <motion.div variants={commonMotion} className="w-full">
            <Image
              src="/images/everafter-form.png"
              alt="EverAfter Films 고객 입력 폼"
              width={1280}
              height={800}
              className="rounded-xl border border-gray-100 w-full h-auto"
            />
            <div className="text-xs text-[#969696] mt-2">
              고객 입력 폼 — 영상 종류 선택, 사진 S3 직접 업로드, 영문 폼 별도
            </div>
          </motion.div>
          <motion.div variants={commonMotion} className="w-full">
            <Image
              src="/images/everafter-dashboard.png"
              alt="EverAfter Films 관리자 대시보드 — 누적 매출, 주문 상태별 집계, 컨펌 대기 · 진행중 주문"
              width={1600}
              height={847}
              className="rounded-xl border border-gray-100 w-full h-auto"
            />
            <div className="text-xs text-[#969696] mt-2">
              관리자 대시보드 — 누적 매출 · 유입 경로 · 상태별 주문 수 · 컨펌 대기 (고객명은 가림)
            </div>
          </motion.div>
          <motion.div variants={commonMotion} className="w-full">
            <Image
              src="/images/everafter-calendar.png"
              alt="EverAfter Films 제작 일정 달력 — 2026년 5월, 제작 시작일 · 마감일 · 완료 · 유튜브 업로드 표시"
              width={1600}
              height={1171}
              className="rounded-xl border border-gray-100 w-full h-auto"
            />
            <div className="text-xs text-[#969696] mt-2">
              제작 일정 달력 — 주문이 가장 많았던 2026년 5월, 제작 시작 · 완료 · 업로드 일정 (고객명은 가림)
            </div>
          </motion.div>
        </motion.div>

        {everAfterData.map((data, idx) => (
          <motion.div
            variants={commonMotion}
            initial="start"
            whileInView="end"
            viewport={{ once: true, amount: 0.3 }}
            className={`w-full ${idx !== everAfterData.length - 1 ? "border-b pb-8" : ""}`}
            key={idx}
          >
            <h4 className="text-2xl font-semibold w-full">{data.title}</h4>
            <ul className="pl-3 flex flex-col gap-2 mt-4">
              {data.list.map((list, idx) => (
                <li
                  key={idx}
                  className="relative pl-3.5 before:absolute before:left-0 before:content-['-'] text-sm break-keep"
                >
                  {list}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
        <motion.div variants={commonMotion} className="w-full">
          <PageNav />
        </motion.div>
      </motion.div>
    </article>
  );
};

export default EverAfterFilmsPage;
