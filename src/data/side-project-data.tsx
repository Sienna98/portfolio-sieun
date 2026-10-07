/* eslint-disable react/jsx-key */
export const kopWorkflowData = [
  {
    title: "📍주요 기능 (커맨드)",
    list: [
      "/my : 내 Asana 태스크 조회 + 진행 단계 · 다음 액션 안내",
      "/setup-asana : 태스크 분석 → 프로젝트/태그 자동 판단 → GitLab 이슈 연동 → 레포별 git worktree 생성",
      "/analyze : 태스크 본문 · 댓글 · 첨부 · Google Docs 기획서 · Figma 캡처 분석 → 코드베이스 파악 → 작업 계획 수립 (3단계 자체 검토)",
      "/build : 계획 기반 코드 구현 → 14단계 셀프 코드리뷰 → 로컬 서버 자동 실행",
      "/done : MR 생성 → AI 리뷰봇 댓글 3단계 분류 처리 → 슬랙 코드리뷰 요청 → 스테이징 배포(GitLab Pipeline/ArgoCD/슬랙 배포봇) → Asana QA 요청",
      "/merge : QA 완료 감지 → 머지 요청 → worktree 정리, /fix : MR 리뷰 · QA 피드백 반영",
      "auto 모드 : /setup-asana {GID} auto 한 줄로 setup → analyze → build → done 자동 체이닝",
    ],
  },
  {
    title: "📍AI 에이전트 설계 포인트",
    list: [
      "자연어로 작업 범위 자동 판단 : 태스크 댓글만 읽고 WEB/API/CMS 태그와 워크트리를 스스로 결정",
      "기획서 · 디자인 분석 → 코드 작성 : Google Docs/Sheets/Slides 자동 읽기, Figma 캡처에서 수치 추출",
      "AI 리뷰봇 댓글 3단계 분류 : 자동 수정(lint/오타) · 사용자 확인(설계 의견) · 스킵(의도적 설계)",
      "작업 히스토리 학습 : 분석 계획 md를 축적해 다음 작업에서 유사 사례를 자동 참고",
      "병렬 실행 : git worktree로 태스크별 독립 폴더 → 여러 터미널에서 동시 진행",
      "파트별 분기 : 프론트오피스 / 버티컬 / 백오피스의 배포 방식 · QA 양식 · 레포 차이를 team-config로 흡수 (v3.4.0)",
    ],
  },
  {
    title: "📍성과",
    list: [
      "태스크 1건당 비개발 반복 업무 약 80% 절감 (약 60분 → 10~15분)",
      "파트 8명 기준 연 864시간 절감 (사람 1명의 약 5개월치)",
      "커맨드 활용률 92.5% · 완전 자동화 성공률 약 50%",
      "프론트오피스 스쿼드 10명 전원 상시 사용, 신규 입사자 5명 무(無)러닝커브 온보딩",
      "2026.03 버티컬 파트 확산 → 2026.07 백오피스 파일럿 → 전사 확산 아키텍처(v3.4.0) 설계",
      "2026.04 사내 AX 프로젝트 정식 제출 · 테크토크(2026.03.11) · 타운홀 발표",
    ],
  },
  {
    title: "📍기술 스택",
    list: [
      "Claude Code (Plugin · Custom Command · Skill · Sub-agent)",
      "Asana REST API, GitLab CLI(glab) & API, Slack Bot API, ArgoCD API, Google Workspace CLI, Jenkins API",
      "MCP (Slack, 자체 개발 kolon-api-tracker)",
      "git worktree, Bash 상태바 스크립트, JSON 태스크 상태 파일",
      "Playwright (후속 스킬 /dev-test)",
    ],
  },
  {
    title: "📍작업 기여도",
    list: [
      "기획 · 설계 · 개발 · 문서화 · 발표 (100%, 1인 개발)",
      "프론트오피스 파트원 8~10명이 일일 업무에 사용하며 피드백 → 버전별 반영",
      <a
        href="https://kop-workflow.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#969696] border-b border-gray-600"
      >
        AX 제출 피치덱 바로가기 (링크)
      </a>,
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
