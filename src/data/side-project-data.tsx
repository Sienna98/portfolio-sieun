/* eslint-disable react/jsx-key */
export const kopWorkflowData = [
  {
    title: "📍주요 기능 (커맨드)",
    list: [
      "/my : 내 Jira 이슈 조회 + 진행 단계 · 다음 액션 안내",
      "/setup : 이슈 분석 → 레포 라벨 자동 판단 → GitLab 이슈 연동 → 레포별 git worktree 생성 (tag 확인 모드 · night 모드)",
      "/analyze : 이슈 본문 · 댓글 · 첨부 · Google Docs 기획서 · Figma 시안 분석 → 코드베이스 파악 → 작업 계획 수립 (3단계 자체 검토)",
      "/build : 계획 기반 코드 구현 → 린트 · 포맷 자동 → 14단계 셀프 코드리뷰(4묶음 병렬 서브에이전트) → 로컬 서버 자동 실행",
      "/done : MR 생성 → AI 리뷰봇 댓글 3단계 분류 처리 → 슬랙 코드리뷰 요청 → 스테이징 배포(GitLab Pipeline/ArgoCD/슬랙 배포봇/Jenkins) → QA 공용 스페이스 티켓 생성",
      "/merge : QA 완료 감지 → 머지 요청 → worktree 정리, /fix : MR 리뷰 · QA 피드백 반영",
      "/watch (Night 모드, 2026.11~) : 미시작 이슈 난이도 등급 판정 → 등급 1·2만 큐 → setup → analyze → build → done 무인 체인 → 질문 대기 · 결과 라벨 · 슬랙 DM 보고. 세션 heartbeat로 끊겨도 20분 내 자가 복구",
      "/stats : Jira 라벨 이력 · GitLab MR만으로 사이클타임 · 등급별 소요 · 리뷰/QA 대기를 집계하는 단일 HTML 대시보드",
      "/deploy (팀원 기여) : 정기 운영 배포 — 머지 요청 수집 → 배포 브랜치 → 베타 → 운영 태그",
      "auto 모드 : /setup {KEY} auto 한 줄로 setup → analyze → build → done 자동 체이닝",
    ],
  },
  {
    title: "📍AI 에이전트 설계 포인트",
    list: [
      "자연어로 작업 범위 자동 판단 : 이슈 본문과 댓글만 읽고 WEB/API/CMS 레포 라벨과 워크트리를 스스로 결정",
      "기획서 · 디자인 분석 → 코드 작성 : Google Docs/Sheets/Slides 자동 읽기, Figma 시안을 크롬에서 직접 읽어 레이어 · 수치 추출",
      "밤에 맡길 일 가르기 : 요구사항만 읽는 등급 판정 서브에이전트(1~5등급 · 레벨 외). 등급 1·2만 자동, 3 이상은 개발자가 설계를 확인하고 강제 실행 라벨을 붙여야 실행",
      "추측하지 않는 무인 실행 : ABORT 규약(멈추고 이유 댓글 · 붙인 라벨 되돌림), 요청자 멘션 A/B 질문 댓글(이슈당 2회 · 3일 기한), 답 안의 지시문은 실행하지 않고 범위가 넓어지는 답은 보고만",
      "AI 리뷰봇 댓글 3단계 분류 : 자동 수정(lint/오타) · 사용자 확인(설계 의견) · 스킵(의도적 설계)",
      "트래커 추상화 : Asana 직접 호출을 '이슈 트래커 연산' 13개로 모아 두고 Jira 전환 시 구현부만 교체 (17개 커맨드 파일 무수정)",
      "작업 히스토리 학습 : 분석 계획 md를 축적해 다음 작업에서 유사 사례를 자동 참고, 실행 이벤트는 JSONL 로그로 영구 기록",
      "병렬 실행 : git worktree로 태스크별 독립 폴더 → 여러 터미널에서 동시 진행",
      "파트별 분기 : 프론트오피스 / 버티컬 / 백오피스 / PO·PIMS / WMS 5개 파트의 배포 방식 · QA 양식 · 레포 차이를 team-pack 설정으로 흡수, 다른 파트 레포가 섞인 이슈는 그 파트 규칙으로 자동 라우팅",
    ],
  },
  {
    title: "📍성과",
    list: [
      "태스크 1건당 비개발 반복 업무 약 80% 절감 (약 60분 → 10~15분), 파트 8명 기준 연 864시간 절감 (2026.04 측정)",
      "커맨드 활용률 92.5% · 완전 자동화 성공률 약 50% (2026.04) → Night 모드에서는 사람이 붙어 있는 시간 0",
      "Night 모드 3주 실측 (2026.11.13 - 12.04) : 등급 판정 53건 · 야간 실행 21건 → 완주 14건 · QA 통과 5건, 하룻밤 8건 연속 완주(1시간 27분, 사람 개입 0회)",
      "프론트오피스 스쿼드 10명 전원 상시 사용, 신규 입사자 5명 무(無)러닝커브 온보딩 → Jira 전환 후 3주간 5개 파트 11명 사용",
      "2026.03 버티컬 → 2026.10 백오피스 → 2026.11 PO/PIMS → 2026.12 WMS 파트 확산, Core plugin + team-pack 구조로 전사 확산 아키텍처 운영 중",
      "2026.04 사내 AX 프로젝트 대상(1등) 수상 · 2026.11 AX 드림팀상 개인 부문 제출 · 테크토크(2026.03.11) · 타운홀 발표",
    ],
  },
  {
    title: "📍기술 스택",
    list: [
      "Claude Code (Plugin · Custom Command · Skill · Sub-agent · 세션 cron)",
      "Jira REST API(JQL · 라벨 상태기계 · 댓글 멘션 · 날짜 필드), Asana REST API(~2026.10)",
      "GitLab CLI(glab) & API, Slack Bot API, ArgoCD API, Jenkins API, Google Workspace CLI",
      "MCP (Slack, 자체 개발 kolon-api-tracker)",
      "git worktree, Bash 상태바 스크립트, JSON 태스크 상태 파일 + JSONL 이벤트 로그, Python 집계 스크립트(/stats)",
      "macOS caffeinate + 권한 자동 승인 세션 (무인 실행 환경)",
      "Playwright (후속 스킬 /dev-test), 크롬 확장 연동 스킬(figma-to-ui · rn-impact)",
    ],
  },
  {
    title: "📍작업 기여도",
    list: [
      "기획 · 설계 · 개발 · 문서화 · 발표 주도 (v1 ~ v3.6 단독 개발, 30여 회 릴리즈)",
      "2026.11부터 팀원 기여 합류 : /watch 질문 대기 · 설계 판단 A/B · 강제 실행 라벨 · /deploy 운영 배포 · 이슈당 에이전트 병렬 실행(팀원 MR 6건+). Core 설계 · 코드리뷰 · 머지 · Confluence 가이드 · 마켓플레이스 배포는 본인 담당",
      "5개 파트 11명이 일일 업무에 사용하며 피드백 → 버전별 반영",
    ],
  },
];

export const purplePlaceData = [
  {
    title: "📍주요 기능",
    list: [
      "좌석 예약 및 취소",
      "예약된 좌석 조회",
      "출근/재택 일정 등록 및 수정",
      "팀원 출근 일정 조회",
      "관리자 계정으로 다른 팀원 출근 일정 수정 및 좌석 변경",
      "보유중인 도서 조회",
      "안마의자 예약",
    ],
  },
  {
    title: "📍기술 스택",
    list: ["React", "Nextjs", "TypeScript", "supabase", "styled-components"],
  },
  {
    title: "📍작업 기여도",
    list: ["전체적인 기획 및 디자인 작업", "웹 퍼블리싱 작업", "프론트 작업"],
  },
];

export const jamongdaData = [
  {
    title: "📍주요 기능",
    list: [
      "회원가입/로그인",
      "단어장 생성, 수정, 삭제 기능",
      "카테고리별 단어 조회",
      "저장된 단어를 활용한 테스트 기능",
      "정답 및 오답 단어를 구분하여 리스트",
    ],
  },
  {
    title: "📍기술 스택",
    list: ["React", "Nextjs App router", "TypeScript", "supabase", "PandaCss"],
  },
  {
    title: "📍작업 기여도",
    list: [
      "전체적인 기획 및 디자인 작업 (100%)",
      "프론트 작업 (50%)",
      <a
        href="https://www.figma.com/design/CCEAi3npvOFckyczGMSuZy/%EC%9E%90%EB%AA%BD%EB%8B%A4?node-id=0-1&m=dev&t=pOAoxBoyGNLt91S9-1"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#969696] border-b border-gray-600"
      >
        피그마 디자인 시안 바로가기 (링크)
      </a>,
      <a
        href="https://github.com/zamongda/jamongda"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#969696] border-b border-gray-600"
      >
        GitHub 바로가기 (링크)
      </a>,
    ],
  },
];
