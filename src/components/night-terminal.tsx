"use client";

import { motion } from "framer-motion";
import { useLang } from "./lang-provider";

// /watch 야간 실행 재구성 — 커맨드 스펙(v3.8.2)의 출력 양식을 그대로 옮긴 화면.
// 이슈 키 · 제목 · 링크는 가상이며, 실제 업무 화면은 싣지 않는다.

type Tone = "cmd" | "head" | "ok" | "warn" | "muted" | "plain";

type Line = { text?: string; cols?: string[]; tone?: Tone; gap?: boolean };

const TERMINAL_LINES: Line[] = [
  { text: "$ /watch", tone: "cmd" },
  { text: "🏷 등급 판정 6건", tone: "head", gap: true },
  { cols: ["SHOP-1203", "상품 상세 배송 안내 문구 변경 - FE 개발", "등급 1", "web 문구"] },
  { cols: ["SHOP-1198", "브랜드관 배너 노출 조건 추가 - FE 개발", "등급 2", "web 기존 기능 수정"] },
  { cols: ["SHOP-1211", "검색 필터 초기화 버튼 추가 - FE 개발", "등급 2", "web 신규 기능"] },
  { cols: ["SHOP-1207", "쿠폰 적용 조건 변경 - BE 개발", "등급 3", "API 기존 기능 수정"], tone: "muted" },
  { cols: ["SHOP-1210", "마이페이지 주문 목록 개편", "등급 4", "web 신규 화면"], tone: "muted" },
  { cols: ["SHOP-1188", "(설명 부족)", "레벨 외", ""], tone: "muted" },
  { text: "🌙 자동실행 큐 (3건)", tone: "head", gap: true },
  { cols: ["1. SHOP-1203", "상품 상세 배송 안내 문구 변경", "등급 1", "기한 12/05  WEB"] },
  { cols: ["2. SHOP-1198", "브랜드관 배너 노출 조건 추가", "등급 2", "기한 12/06  WEB"] },
  { cols: ["3. SHOP-1211", "검색 필터 초기화 버튼 추가", "등급 2", "기한 12/09  WEB"] },
  { text: "▶ [1/3] SHOP-1203 — 에이전트 시작 (동시 1/3)", tone: "ok", gap: true },
  { text: "▶ [2/3] SHOP-1198 — 에이전트 시작 (동시 2/3)", tone: "ok" },
  { text: "▶ [3/3] SHOP-1211 — 에이전트 시작 (동시 3/3)", tone: "ok" },
  { text: "📍 SHOP-1203 /setup   [9/9]   워크트리 생성 · wf-셋업완료", gap: true },
  { text: "📍 SHOP-1203 /analyze [6/6]   작업 계획 · 3단계 자체 검토 통과" },
  { text: "📍 SHOP-1198 /analyze [4/6]   노출 조건 해석이 2가지 → 요청자 멘션 A/B 질문 댓글", tone: "warn" },
  { text: "❓ SHOP-1198 — 요청자 답변 대기: 비로그인 상태에서도 노출하는지 (wf-auto-waiting)", tone: "warn" },
  { text: "📍 SHOP-1203 /build   [5/6]   셀프 코드리뷰 14/14 항목 통과" },
  { text: "📍 SHOP-1203 /done    [4/12]  AI 리뷰 대기 (파이프라인 running, 3분 경과)" },
  { text: "📍 SHOP-1203 /done    [9/12]  스테이징 배포 ✅ · kop-review 지적 2 → 반영 2" },
  { text: "📍 SHOP-1203 /done    [12/12] 슬랙 코드리뷰 요청 전송 · wf-auto-end", tone: "ok" },
  { text: "📍 SHOP-1211 /done    [12/12] 슬랙 코드리뷰 요청 전송 · wf-auto-end", tone: "ok" },
  { text: "🏷 등급 판정 6건 (1: 1 · 2: 2 · 3+: 2 · 레벨 외: 1) → 자동 처리 대상 3건, 미처리 표시 3건", tone: "head", gap: true },
  { text: "🌙 3건 처리 — 완료 2 · 질문 대기 1 · 중단 0 · 총 58분", tone: "head" },
  { text: "  ✅ SHOP-1203 배송 안내 문구 변경 — MR !412 · 스테이징 ✅ · 19분", tone: "ok" },
  { text: "  ✅ SHOP-1211 검색 필터 초기화 버튼 — MR !413 · 스테이징 ✅ · 31분", tone: "ok" },
  { text: "  ❓ SHOP-1198 배너 노출 조건 — 요청자 답변 대기 (답이 달리면 다음 /watch가 이어감)", tone: "warn" },
  { text: "아침에: /my 로 확인 → 각 이슈 /done {KEY} 로 코드리뷰부터 이어가기", tone: "muted" },
];

const DM_LINES: Line[] = [
  { text: "🌙 SHOP-1203 상품 상세 배송 안내 문구 변경 — 완료(리뷰 대기) · 19분", tone: "head" },
  { text: "이렇게 이해했습니다", tone: "head", gap: true },
  { text: "  상품 상세 배송 안내 영역의 문구를 기획서 v2 기준으로 교체 (국문 · 영문)" },
  { text: "  ⚠️ 가정: 앱 웹뷰도 같은 컴포넌트를 쓰므로 별도 앱 작업 없음", tone: "warn" },
  { text: "바꾼 것: 배송 안내 문구 상수와 번역 키 교체, 컴포넌트 2개", gap: true },
  { text: "MR: Draft !412   스테이징: 배포 ✅" },
  { text: "검증: lint · 빌드 통과 · 리뷰 지적 0건" },
  { text: "MR 코드리뷰: kop-review 지적 2 → 반영 2 · 남은 것 0" },
  { text: "코드리뷰 요청: 슬랙 전송함" },
  { text: "사람이 확인할 것", tone: "head", gap: true },
  { text: "  - 영문 문구 줄바꿈 — 스테이징 모바일 화면에서 확인" },
  { text: "다음: 리뷰 승인 후 /done SHOP-1203  (QA 요청까지 이어감)", tone: "muted", gap: true },
];

const TERMINAL_LINES_EN: Line[] = [
  { text: "$ /watch", tone: "cmd" },
  { text: "🏷 Grading 6 issues", tone: "head", gap: true },
  { cols: ["SHOP-1203", "Update shipping notice on product detail - FE", "Grade 1", "web copy"] },
  { cols: ["SHOP-1198", "Add display condition to brand page banner - FE", "Grade 2", "web existing feature"] },
  { cols: ["SHOP-1211", "Add reset button to search filters - FE", "Grade 2", "web new feature"] },
  { cols: ["SHOP-1207", "Change coupon conditions - BE", "Grade 3", "API existing feature"], tone: "muted" },
  { cols: ["SHOP-1210", "Redesign My Page order list", "Grade 4", "web new screen"], tone: "muted" },
  { cols: ["SHOP-1188", "(not enough detail)", "Ungraded", ""], tone: "muted" },
  { text: "🌙 Auto-run queue (3)", tone: "head", gap: true },
  { cols: ["1. SHOP-1203", "Update shipping notice on product detail", "Grade 1", "Due 12/05  WEB"] },
  { cols: ["2. SHOP-1198", "Add display condition to brand page banner", "Grade 2", "Due 12/06  WEB"] },
  { cols: ["3. SHOP-1211", "Add reset button to search filters", "Grade 2", "Due 12/09  WEB"] },
  { text: "▶ [1/3] SHOP-1203 — agent started (1/3 running)", tone: "ok", gap: true },
  { text: "▶ [2/3] SHOP-1198 — agent started (2/3 running)", tone: "ok" },
  { text: "▶ [3/3] SHOP-1211 — agent started (3/3 running)", tone: "ok" },
  { text: "📍 SHOP-1203 /setup   [9/9]   Worktree created · setup label added", gap: true },
  { text: "📍 SHOP-1203 /analyze [6/6]   Work plan · passed 3-step self-check" },
  { text: "📍 SHOP-1198 /analyze [4/6]   Display condition can be read 2 ways → A/B question to requester", tone: "warn" },
  { text: "❓ SHOP-1198 — waiting for requester: show it when logged out too? (wf-auto-waiting)", tone: "warn" },
  { text: "📍 SHOP-1203 /build   [5/6]   Self code review 14/14 passed" },
  { text: "📍 SHOP-1203 /done    [4/12]  Waiting for AI review (pipeline running, 3 min elapsed)" },
  { text: "📍 SHOP-1203 /done    [9/12]  Staging deploy ✅ · kop-review 2 findings → 2 fixed" },
  { text: "📍 SHOP-1203 /done    [12/12] Slack review request sent · wf-auto-end", tone: "ok" },
  { text: "📍 SHOP-1211 /done    [12/12] Slack review request sent · wf-auto-end", tone: "ok" },
  { text: "🏷 6 graded (1: 1 · 2: 2 · 3+: 2 · ungraded: 1) → 3 to auto-run, 3 marked as not processed", tone: "head", gap: true },
  { text: "🌙 3 processed — 2 done · 1 waiting on question · 0 aborted · 58 min total", tone: "head" },
  { text: "  ✅ SHOP-1203 Shipping notice update — MR !412 · staging ✅ · 19 min", tone: "ok" },
  { text: "  ✅ SHOP-1211 Search filter reset button — MR !413 · staging ✅ · 31 min", tone: "ok" },
  { text: "  ❓ SHOP-1198 Banner display condition — waiting for requester (next /watch resumes once answered)", tone: "warn" },
  { text: "In the morning: check with /my → continue each issue from code review with /done {KEY}", tone: "muted" },
];

const DM_LINES_EN: Line[] = [
  { text: "🌙 SHOP-1203 Update shipping notice on product detail — done (awaiting review) · 19 min", tone: "head" },
  { text: "How I understood it", tone: "head", gap: true },
  { text: "  Replace the shipping notice copy on product detail per spec v2 (Korean · English)" },
  { text: "  ⚠️ Assumption: the app webview uses the same component, so no separate app work", tone: "warn" },
  { text: "Changed: shipping notice constants and translation keys, 2 components", gap: true },
  { text: "MR: Draft !412   Staging: deployed ✅" },
  { text: "Checks: lint · build passed · 0 review findings" },
  { text: "MR code review: kop-review 2 findings → 2 fixed · 0 remaining" },
  { text: "Code review request: sent on Slack" },
  { text: "For a person to check", tone: "head", gap: true },
  { text: "  - English line breaks — check on the staging mobile view" },
  { text: "Next: after review approval, /done SHOP-1203  (continues to the QA request)", tone: "muted", gap: true },
];

const TONE: Record<Tone, string> = {
  cmd: "text-[#58CE8F] font-semibold",
  head: "text-white font-semibold",
  ok: "text-[#7ee2a8]",
  warn: "text-[#f5c26b]",
  muted: "text-[#8a8a8a]",
  plain: "text-[#d4d4d4]",
};

const lineMotion = {
  start: { opacity: 0, y: 4 },
  end: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.25 + i * 0.07, duration: 0.25 },
  }),
};

const Lines = ({ lines }: { lines: Line[] }) => (
  <>
    {lines.map((l, i) => (
      <motion.div
        key={i}
        custom={i}
        variants={lineMotion}
        className={`${TONE[l.tone ?? "plain"]} ${l.gap ? "mt-3" : ""} ${
          l.cols ? "grid grid-cols-[max-content_minmax(16rem,max-content)_max-content_max-content] gap-x-4 pl-2" : ""
        }`}
      >
        {l.cols ? l.cols.map((c, j) => <span key={j}>{c}</span>) : l.text}
      </motion.div>
    ))}
  </>
);

const NightTerminal = () => {
  const { t } = useLang();

  return (
    <div className="w-full flex flex-col gap-3">
      {/* 터미널 — 퇴근 전 /watch 한 줄 → 밤 → 종료 보고 */}
      <motion.div
        initial="start"
        whileInView="end"
        viewport={{ once: true, amount: 0.2 }}
        className="rounded-lg overflow-hidden bg-[#1e1e1e] shadow-lg text-left"
      >
        <div className="flex items-center gap-2 px-3 py-2 bg-[#2b2b2b]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-[11px] text-[#9a9a9a]">
            claude --permission-mode auto · /watch · 18:42 → 06:10
          </span>
        </div>
        <div className="overflow-x-auto">
          <div className="px-4 py-3 font-mono text-[11px] md:text-xs leading-5 whitespace-pre min-w-max">
            <Lines lines={t(TERMINAL_LINES, TERMINAL_LINES_EN)} />
          </div>
        </div>
      </motion.div>

      {/* 슬랙 DM — 아침에 받는 이슈별 보고 */}
      <motion.div
        initial="start"
        whileInView="end"
        viewport={{ once: true, amount: 0.2 }}
        className="rounded-lg overflow-hidden bg-[#1a1d21] shadow-lg text-left"
      >
        <div className="flex items-center gap-2 px-3 py-2 bg-[#222529] text-[11px] text-[#9a9a9a]">
          <span className="w-5 h-5 rounded bg-[#58CE8F] text-[#1a1d21] font-bold text-[10px] flex items-center justify-center">
            K
          </span>
          <span className="text-white font-semibold">kop-workflow</span>
          <span>{t("앱", "App")} · DM · 06:10</span>
        </div>
        <div className="overflow-x-auto">
          <div className="px-4 py-3 font-mono text-[11px] md:text-xs leading-5 whitespace-pre min-w-max">
            <Lines lines={t(DM_LINES, DM_LINES_EN)} />
          </div>
        </div>
      </motion.div>

      <div className="text-[#969696] text-xs text-center break-keep leading-5">
        {t(
          "/watch 야간 실행 재구성 — 커맨드 스펙(v3.8.2)의 출력 양식을 그대로 옮긴 화면입니다.",
          "A reconstruction of an overnight /watch run, following the output format in the command spec (v3.8.2).",
        )}
        <br />
        {t(
          "이슈 키 · 제목 · MR 번호는 가상이며, 실제 업무 화면은 사내 정보라 싣지 않았습니다.",
          "Issue keys, titles and MR numbers are fictional; real work screens are internal and not shown.",
        )}
      </div>
    </div>
  );
};

export default NightTerminal;
