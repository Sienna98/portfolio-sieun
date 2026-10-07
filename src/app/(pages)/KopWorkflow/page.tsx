"use client";

import { kopWorkflowData } from "@/data/side-project-data";
import { commonMotion, staggerMotion } from "@/motions/common-motions";
import { motion } from "framer-motion";
import Image from "next/image";

const KopWorkflowPage = () => {
  return (
    <article className="lg:px-8 lg:py-14 min-w-[375px] w-full flex justify-center items-center">
      <motion.div
        variants={staggerMotion}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        className="bg-white w-full pt-10 pb-[100px] md:pb-[80px] md:w-[768px] flex flex-col justify-center items-start lg:shadow-lg  px-5 lg:px-10 gap-8"
      >
        <motion.div
          variants={commonMotion}
          className="flex justify-between items-center w-full"
        >
          <div>
            <h3 className="text-4xl font-semibold w-full">KOP Workflow</h3>
            <div className="text-[#969696] mt-1">
              Claude Code 기반 개발 워크플로우 자동화 플러그인
            </div>
          </div>
          <button
            className="flex flex-col items-center gap-2 hover:opacity-60 transition"
            onClick={() =>
              window.open("https://kop-workflow.vercel.app", "_blank")
            }
          >
            <img
              src="/icons/external-link.svg"
              alt="바로가기"
              width="20"
              height="20"
            />
            <span className="text-sm text-[#969696] whitespace-nowrap">
              피치덱
            </span>
          </button>
        </motion.div>
        <motion.div variants={commonMotion}>
          <div className="font-medium">
            AI Automation / Front-end
            <span className="text-[#969696] ml-1.5">
              - 1인 개발 (파트원 8~10명 실사용 · 피드백)
            </span>
          </div>
          <div className="mt-1 text-sm">2026.02 - 현재 (v3.4.0 전사 확산 진행 중)</div>
        </motion.div>
        <motion.div
          variants={staggerMotion}
          className="w-full flex flex-col justify-center items-center gap-8 text-center"
        >
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-1.png"
              alt="KOP-Workflow 17단계의 반복 업무를 단 3개의 커맨드로"
              width="740"
              height="402"
              loading="eager"
              priority
            />
          </motion.div>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {`프론트오피스 개발자로 일하면서 가장 크게 느낀 것은 "개발 외 반복 업무 시간이 길다"는 사실이었습니다.
태스크 하나를 처리하려면 Asana, GitLab, Slack, ArgoCD 등 6개 도구를 오가며
태그 추가, 이슈 확인, 브랜치 생성, MR 생성, 리뷰 요청, 배포, QA 댓글, 머지 요청까지
17단계를 손으로 반복해야 했고, 코드 작성을 제외한 나머지에만 태스크당 약 1시간이 들었습니다.

사내 테크토크에서 Asana MCP로 개발을 자동화하는 사례를 듣고 처음에는 "개발 자체"를 자동화해 보려 했지만,
태스크에 정보가 부족하고 기획서 링크를 읽을 권한이 없어 금방 벽에 부딪혔습니다.
그래서 방향을 바꿨습니다. 개발 자체가 아니라, 개발을 둘러싼 반복 워크플로우를 자동화하자.
실제 업무 흐름을 단계별로 분해해 Claude가 따라 할 수 있는 markdown 스펙으로 옮겼고,
워크샵 당일 약 4시간 만에 v1이 돌아갔습니다.`}
          </motion.p>
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-2.png"
              alt="17단계 → 3커맨드 전후 비교"
              width="740"
              height="402"
            />
          </motion.div>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {`이후는 파트원들의 실사용 피드백이 이끌었습니다.
브랜치가 꼬인다는 말에 git worktree 기반 병렬 구조로 바꿨고(v2),
AI 리뷰봇 댓글을 일일이 보는 게 번거롭다는 말에 댓글을 자동 수정 / 사용자 확인 / 스킵으로 분류하는 로직을 넣었습니다(v3).
기획서를 읽고 코드까지 써 주면 좋겠다는 요청은 /analyze와 /build 커맨드가 되었고,
지금은 사용자가 입력하는 커맨드가 /my, /setup-asana auto, /merge 단 3개입니다.

프론트오피스 8명의 일일 사용으로 검증한 뒤 버티컬 파트(슬랙 배포봇 · Hybris · Jenkins · 11개 사이트)로 확산했고,
현재는 Core plugin + 팀별 team-pack 구조(v3.4.0)로 백오피스 파트 파일럿을 진행하며 전사 도입을 준비하고 있습니다.
이 과정에서 가장 크게 배운 것은, 자동화하기 좋은 것과 어려운 것을 구분하는 일이었습니다.
반복적인 API 호출과 상태 전이는 AI에게 맡기고, 설계 판단과 비즈니스 결정은 사람이 하도록 경계를 긋는 것.
그 경계를 잘 그을수록 "사용자 개입 없이 완주하는 비율"이 올라갔습니다.`}
          </motion.p>
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-3.png"
              alt="KOP-Workflow AI 에이전트 5가지 핵심 역량"
              width="740"
              height="402"
            />
          </motion.div>
        </motion.div>
        {kopWorkflowData.map((data, idx) => (
          <motion.div
            variants={commonMotion}
            initial="start"
            whileInView="end"
            viewport={{ once: true, amount: 0.3 }}
            className={`w-full ${
              idx !== kopWorkflowData.length - 1 ? "border-b pb-8" : ""
            }`}
            key={idx}
          >
            <h4 className="text-2xl font-semibold w-full">{data.title}</h4>
            <ul className="pl-3 flex flex-col gap-2 mt-4">
              {data.list.map((list, idx) => (
                <li
                  key={idx}
                  className="before:content-['-'] before:pr-1.5 text-sm break-keep"
                >
                  {list}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </article>
  );
};

export default KopWorkflowPage;
