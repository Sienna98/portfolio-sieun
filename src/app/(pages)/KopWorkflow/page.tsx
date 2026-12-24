"use client";

import { kopWorkflowData } from "@/data/side-project-data";
import { kopWorkflowDataEn } from "@/data/en/side-project-data";
import { commonMotion, staggerMotion } from "@/motions/common-motions";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/components/lang-provider";
import PageNav from "@/components/page-nav";
import NightTerminal from "@/components/night-terminal";

const KopWorkflowPage = () => {
  const { t } = useLang();
  const sections = t(kopWorkflowData, kopWorkflowDataEn);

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
              {t(
                "Claude Code 기반 개발 워크플로우 자동화 플러그인",
                "A Claude Code plugin that automates the development workflow",
              )}
            </div>
          </div>
        </motion.div>
        <motion.div variants={commonMotion}>
          <div className="font-medium">
            AI Automation / Front-end
            <span className="text-[#969696] ml-1.5">
              {t(
                "- 주도 개발 (6개 스쿼드 · 약 22명 사용)",
                "- Lead developer (6 squads · about 22 users)",
              )}
            </span>
          </div>
          <div className="mt-1 text-sm">
            {t(
              "2026.02 - 현재 (v3.8.2 · Night 모드 운영 중)",
              "Feb 2026 - Present (v3.8.2 · Night mode live)",
            )}
          </div>
        </motion.div>
        <motion.div
          variants={staggerMotion}
          className="w-full flex flex-col justify-center items-center gap-8 text-center"
        >
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-1.png"
              alt={t(
                "KOP-Workflow 17단계의 반복 업무를 단 3개의 커맨드로",
                "KOP-Workflow — 17 repetitive steps in just 3 commands",
              )}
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
            {t(
              `프론트오피스 개발자로 일하면서 가장 크게 느낀 것은 "개발 외 반복 업무 시간이 길다"는 사실이었습니다.
태스크 하나를 처리하려면 Asana, GitLab, Slack, ArgoCD 등 6개 도구를 오가며
태그 추가, 이슈 확인, 브랜치 생성, MR 생성, 리뷰 요청, 배포, QA 댓글, 머지 요청까지
17단계를 손으로 반복해야 했고, 코드 작성을 제외한 나머지에만 태스크당 약 1시간이 들었습니다.

사내 테크토크에서 Asana MCP로 개발을 자동화하는 사례를 듣고 처음에는 "개발 자체"를 자동화해 보려 했지만,
태스크에 정보가 부족하고 기획서 링크를 읽을 권한이 없어 금방 벽에 부딪혔습니다.
그래서 방향을 바꿨습니다. 개발 자체가 아니라, 개발을 둘러싼 반복 워크플로우를 자동화하자.
실제 업무 흐름을 단계별로 분해해 Claude가 따라 할 수 있는 markdown 스펙으로 옮겼고,
워크샵 당일 약 4시간 만에 v1이 돌아갔습니다.`,
              `As a front-office developer, what struck me most was how much time went into repetitive work outside of coding.
Handling a single task meant moving between six tools, including Asana, GitLab, Slack and ArgoCD,
and repeating 17 manual steps: adding tags, checking issues, creating branches and MRs, requesting reviews, deploying, commenting for QA and requesting merges.
Everything except writing code took about an hour per task.

After hearing at an internal tech talk how someone automated development with Asana MCP, I first tried to automate development itself.
I soon hit a wall: tasks lacked information, and there was no permission to read linked specs.
So I changed direction. Instead of development itself, automate the repetitive workflow around it.
I broke our real process into steps and wrote them as markdown specs Claude could follow.
On the day of the workshop, v1 was running in about four hours.`,
            )}
          </motion.p>
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-2.png"
              alt={t(
                "17단계 → 3커맨드 전후 비교",
                "Before and after: 17 steps → 3 commands",
              )}
              width="740"
              height="402"
            />
          </motion.div>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {t(
              `이후는 팀원들의 실사용 피드백이 이끌었습니다.
브랜치가 꼬인다는 말에 git worktree 기반 병렬 구조로 바꿨고(v2),
AI 리뷰봇 댓글을 일일이 보는 게 번거롭다는 말에 댓글을 자동 수정 / 사용자 확인 / 스킵으로 분류하는 로직을 넣었습니다(v3).
기획서를 읽고 코드까지 써 주면 좋겠다는 요청은 /analyze와 /build 커맨드가 되었고,
지금은 사용자가 입력하는 커맨드가 /my, /setup {"{KEY}"} auto, /merge 단 3개입니다.

프론트오피스 8명의 일일 사용으로 검증한 뒤 버티컬 스쿼드(슬랙 배포봇 · Hybris · Jenkins · 11개 사이트)로 확산했고,
이후 Core plugin + 팀별 team-pack 구조로 백오피스 · PO/PIMS · WMS까지 넓혀,
지금은 업무 구조상 이 워크플로우를 쓸 수 있는 스쿼드 전체에 전파된 상태입니다.
이 과정에서 가장 크게 배운 것은, 자동화하기 좋은 것과 어려운 것을 구분하는 일이었습니다.
반복적인 API 호출과 상태 전이는 AI에게 맡기고, 설계 판단과 비즈니스 결정은 사람이 하도록 경계를 긋는 것.
그 경계를 잘 그을수록 "사용자 개입 없이 완주하는 비율"이 올라갔습니다.`,
              `From there, feedback from teammates who used it every day led the way.
When they said branches were getting tangled, I moved to a parallel structure based on git worktree (v2).
When they said checking every AI review-bot comment was tedious, I added logic that sorts comments into auto-fix, ask the user, or skip (v3).
Requests to read the spec and write the code too became the /analyze and /build commands.
Today, users type just three commands: /my, /setup {KEY} auto, and /merge.

After proving it through daily use by 8 front-office developers, I expanded it to the Vertical squad (Slack deploy bot, Hybris, Jenkins, 11 sites),
then to Back Office, PO/PIMS and WMS with a core plugin + team-pack structure.
It has now reached every squad whose work allows them to use it.
The biggest lesson was telling apart what is easy to automate from what is not.
Leave repetitive API calls and state transitions to AI, and keep design judgment and business decisions with people.
The better I drew that line, the more runs finished without user intervention.`,
            )}
          </motion.p>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {t(
              `퍼뜨리는 방식에도 코드만큼 공을 들였습니다.
새 파트를 붙일 때는 질문지를 먼저 보냅니다.
레포 · 배포 방식 · 리뷰 채널 · QA 담당을 회신받아 team-pack 설정 파일 하나로 옮기고,
그 파트의 개발자 한 명이 실제 이슈 한 건으로 파일럿을 끝낸 뒤에 배포합니다.
백오피스는 이 과정에서 Jenkins 배포 구조가 다르다는 것을 발견해 설정으로 흡수했고,
WMS는 12월 초 질문지 회신에서 시작해 같은 달 안에 배포까지 갔습니다.
버전마다 Confluence에 업데이트 가이드를 남기고 팀 마켓플레이스로 배포해서,
팀원은 /init 한 번으로 설치하고,
신규 입사자 5명은 코드베이스와 배포 절차에 익숙해지는 기간 없이 바로 실제 이슈 처리에 투입됐습니다.`,
              `I put as much care into rolling it out as into the code.
When a new team joins, I send a questionnaire first.
Their answers on repos, deployment, review channels and QA owners become a single team-pack config file,
and we release only after one of their developers completes a pilot on a real issue.
With Back Office, this process revealed a different Jenkins deployment setup, which I absorbed into the config.
WMS went from questionnaire in early December to release within the same month.
Every version comes with an update guide on Confluence and ships through the team marketplace,
so teammates install it with a single /init,
and 5 new hires went straight to real issues without a ramp-up period on the codebase or deployment process.`,
            )}
          </motion.p>
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-3.png"
              alt={t(
                "KOP-Workflow AI 에이전트 5가지 핵심 역량",
                "Five core capabilities of the KOP-Workflow AI agent",
              )}
              width="740"
              height="402"
            />
          </motion.div>
          <motion.div variants={commonMotion} className="w-full pt-4">
            <h4 className="text-2xl font-semibold w-full text-left">
              {t(
                "2차 — Night 모드 (2026.11 ~)",
                "Phase 2 — Night mode (since Nov 2026)",
              )}
            </h4>
            <div className="text-[#969696] mt-1 text-sm text-left">
              {t(
                "퇴근 전 /watch 한 줄, 아침에는 코드리뷰 요청까지 끝난 MR",
                "One /watch before leaving work; by morning, MRs with code review already requested",
              )}
            </div>
          </motion.div>
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-night-1.png"
              alt={t(
                "KOP-Workflow Night 모드 — 퇴근 후에도 일하는 개발 파이프라인",
                "KOP-Workflow Night mode — a development pipeline that works after hours",
              )}
              width="740"
              height="402"
            />
          </motion.div>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {t(
              `2026년 11월에는 자동화의 성격을 한 번 더 바꿨습니다.
4월의 1차 자동화는 개발자가 낮에 터미널 앞에서 직접 커맨드를 입력해야 실행됐습니다. 사람이 있을 때만요.
이제는 퇴근 전 /watch 한 줄이면 내 Jira 이슈 전부에 난이도 등급(1~5)을 붙이고, 쉬운 것(등급 1·2)만 골라
밤새 이슈별로 셋업 → 분석 → 구현 → 셀프리뷰 → Draft MR → 스테이징배포 → MR 코드리뷰 · 수정 → 슬랙 코드리뷰 요청까지 처리합니다.

같은 달 회사의 이슈 트래커가 Asana에서 Jira로 바뀌었는데,
미리 17개 커맨드의 트래커 호출을 13개 연산으로 추상화해 둔 덕에
구현부만 교체해 전환 당일 전 스쿼드가 동시에 옮겨갈 수 있었습니다.`,
              `In November 2026, I changed the nature of the automation once more.
The first version, from April, only ran when a developer typed commands at a terminal during the day. Only when someone was there.
Now, one /watch before leaving work grades all my Jira issues by difficulty (1-5) and picks only the easy ones (grades 1 and 2).
Overnight, each issue goes through setup → analysis → implementation → self-review → draft MR → staging deploy → MR code review and fixes → Slack review request.

That same month, the company moved its issue tracker from Asana to Jira.
Because I had already abstracted the tracker calls in 17 commands into 13 operations,
only the implementation had to be replaced, and every squad moved over on the day of the switch.`,
            )}
          </motion.p>
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-night-2.png"
              alt={t(
                "/watch 한 줄이 밤새 하는 일 — 등급 판정 → 큐 선별 → 무인 체인 → 정지·보고",
                "What a single /watch does overnight — grading → queue → unattended chain → stop and report",
              )}
              width="740"
              height="402"
            />
          </motion.div>
          <motion.div variants={commonMotion} className="w-full">
            <NightTerminal />
          </motion.div>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {t(
              `무인 실행에서 가장 공들인 것은 "추측하지 않는다"는 원칙입니다.
이슈번호 · 기획서 · 요구사항처럼 틀리면 안 되는 것은 멈추고 이유를 남기며(ABORT),
모르는 것은 요청자를 멘션한 A/B 질문 댓글을 남기고 다음 이슈로 넘어갑니다.
답이 달리면 다음 /watch가 멈춘 자리부터 이어가고, 연결이 끊겨도 20분 안에 스스로 복구합니다.
자동 범위는 되돌리기 쉬운 브랜치 · MR · 스테이징 배포 · 코드리뷰 요청까지 진행하고,
리뷰 승인 · 머지 · 운영 배포는 사람이 합니다.`,
              `What I worked hardest on for unattended runs is one principle: never guess.
For things that must not be wrong, such as issue numbers, specs and requirements, it stops and leaves the reason (ABORT).
For things it does not know, it posts an A/B question mentioning the requester and moves on to the next issue.
Once answered, the next /watch picks up where it stopped, and if the connection drops it recovers by itself within 20 minutes.
Automation covers what is easy to undo: branches, MRs, staging deploys and review requests.
Review approval, merging and production deploys are done by people.`,
            )}
          </motion.p>
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-night-3.png"
              alt={t(
                "추측하지 않는다 — 무인 실행의 안전장치 (ABORT 규약 · 결과 라벨 · 자가 복구)",
                "Never guess — safeguards for unattended runs (ABORT protocol, result labels, self-recovery)",
              )}
              width="740"
              height="402"
            />
          </motion.div>
          <motion.div variants={commonMotion}>
            <Image
              src="/images/kop-workflow-night-4.png"
              alt={t(
                "팀이 실제로 쓰고 있다 — Jira 전환 후 3주 실측과 11~12월 릴리즈",
                "In real use by the team — 3 weeks of data after the Jira migration and Nov-Dec releases",
              )}
              width="740"
              height="402"
            />
          </motion.div>
          <motion.p
            variants={commonMotion}
            className="text-sm whitespace-pre-wrap break-keep leading-6"
          >
            {t(
              `3주의 테스트 기간 동안 밤에 21건을 돌려 14건을 사람 개입 없이 완주했고, 그중 5건은 QA까지 통과했습니다.
11월 30일에는 마이페이지 개편 에픽을 8개 구좌로 쪼개 하룻밤(1시간 27분)에 연속으로 끝냈습니다.
이 결과를 2026.11 AX 드림팀상 개인 부문으로 제출했습니다.

물론 밤에 다 되는 것은 아닙니다.
같은 3주 동안 등급을 매긴 53건 중 밤에 맡길 수 있는 등급 1·2는 10건뿐이었습니다.
나머지는 설계 판단이 필요한 등급 3 이상이거나, 요청 티켓처럼 설명이 부족해 등급조차 매길 수 없는 이슈였습니다.
돌린 21건 중 중단된 5건도 코드가 틀려서가 아니라,
코드로 고칠 문제가 아니거나(앱의 카카오톡 이미지 잘림), 이미 같은 기능 · 같은 이슈가 있거나,
개발 이슈가 아닌 요청 티켓이라 멈춘 것이었습니다. 요청 티켓 스페이스는 그 뒤 후보에서 아예 빼도록 고쳤습니다.
그래서 지금 Night 모드의 병목은 AI가 아니라 이슈의 품질입니다.
기획서와 요구사항이 정리된 이슈는 밤에 끝나고, 그렇지 않은 이슈는 사람이 먼저 정리해야 합니다.

지금은 더 이상 1인 프로젝트가 아닙니다.
워크플로우 본체(커맨드 체인 · Core plugin · 팀별 team-pack)는 제가 설계하고 개발했지만,
그 안의 핵심 단계에는 팀원들이 만든 플러그인을 코어로 끼워 씁니다.
동료가 만든 KOP 코드리뷰 플러그인이 셀프리뷰 뒤 2차 리뷰와 야간 MR 리뷰를 맡고,
팀 마켓플레이스의 난이도 등급 판정 플러그인이 /watch가 밤에 처리할 이슈를 고르고,
동료가 만든 피그마 스킬이 /analyze · /build에서 시안을 크롬으로 직접 열어 레이어와 수치를 읽습니다.
저는 Core 설계와 팀별 team-pack, 리뷰 · 릴리즈 · 가이드를 맡습니다.
"AI를 잘 쓰는 개발자"에서 "팀이 AI를 잘 쓰게 만드는 개발자"로 역할이 옮겨간 셈입니다.`,
              `Over a 3-week test, it ran 21 issues at night and completed 14 without human intervention, 5 of which passed QA.
On November 30, it finished a My Page redesign epic, split into 8 sections, back to back in one night (1 h 27 min).
I submitted these results for the individual category of the AX Dream Team Award in November 2026.

Of course, not everything can be done overnight.
Of the 53 issues graded in those 3 weeks, only 10 were grade 1 or 2 and could be left to run at night.
The rest were grade 3 or above and needed design judgment, or were request tickets with too little detail to grade.
The 5 of 21 runs that stopped did not stop because the code was wrong.
Some could not be fixed in code (a cropped KakaoTalk image in the app), some duplicated an existing feature or issue,
and some were request tickets rather than development issues. I have since excluded the request ticket space from the candidates.
So the bottleneck of Night mode today is not the AI but the quality of the issues.
Issues with clear specs and requirements finish overnight; the others need a person to sort them out first.

It is no longer a one-person project.
I designed and built the workflow itself (command chain, core plugin, team packs),
but its key steps now use plugins made by teammates.
A colleague's KOP code review plugin handles the second review after self-review and the overnight MR review,
a difficulty grading plugin from the team marketplace chooses which issues /watch takes on at night,
and a colleague's Figma skill opens designs in Chrome to read layers and measurements during /analyze and /build.
I look after the core design, team packs, reviews, releases and guides.
My role has moved from "a developer who uses AI well" to "a developer who helps the team use AI well."`,
            )}
          </motion.p>
        </motion.div>
        {sections.map((data, idx) => (
          <motion.div
            variants={commonMotion}
            initial="start"
            whileInView="end"
            viewport={{ once: true, amount: 0.3 }}
            className={`w-full ${idx === 0 ? "border-t pt-8" : ""} ${
              idx !== sections.length - 1 ? "border-b pb-8" : ""
            }`}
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

export default KopWorkflowPage;
