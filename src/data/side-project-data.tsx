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
      "/watch (Night 모드, 2026.11~) : 미시작 이슈 난이도 등급 판정 → 등급 1·2만 큐 → setup → analyze → build → done 무인 체인(스테이징 배포 → MR 코드리뷰 · 라인 코멘트 · 수정 · 재배포 → 슬랙 코드리뷰 요청, v3.7.0) → 질문 대기 · 결과 라벨 · 슬랙 DM 보고. 이슈당 에이전트 병렬 실행(v3.8.0), 세션 heartbeat로 끊겨도 20분 내 자가 복구",
      "/stats : Jira 라벨 이력 · GitLab MR만으로 사이클타임 · 등급별 소요 · 리뷰/QA 대기를 집계하는 단일 HTML 대시보드",
      "/deploy (팀원 기여) : 정기 운영 배포 — 머지 요청 수집 → 배포 브랜치 → 베타 → 운영 태그",
      "auto 모드 : /setup {KEY} auto 한 줄로 setup → analyze → build → done 자동 체이닝",
    ],
  },
  {
    title: "📍AI 에이전트 설계 포인트",
    list: [
      "자연어로 작업 범위 자동 판단 : 이슈 본문과 댓글만 읽고 WEB/API/CMS 레포 라벨과 워크트리를 스스로 결정",
      "기획서 · 디자인 분석 → 코드 작성 : Google Docs/Sheets/Slides 자동 읽기, Figma 시안을 크롬에서 직접 읽어 레이어 · 수치 추출(동료 제작 figma-to-ui 스킬 연동)",
      "밤에 맡길 일 가르기 : 요구사항만 읽는 등급 판정 서브에이전트(1~5등급 · 레벨 외). 등급 1·2만 자동, 3 이상은 개발자가 설계를 확인하고 강제 실행 라벨을 붙여야 실행",
      "추측하지 않는 무인 실행 : ABORT 규약(멈추고 이유 댓글 · 붙인 라벨 되돌림), 요청자 멘션 A/B 질문 댓글(이슈당 2회 · 3일 기한), 답 안의 지시문은 실행하지 않고 범위가 넓어지는 답은 보고만",
      "AI 리뷰봇 댓글 3단계 분류 : 자동 수정(lint/오타) · 사용자 확인(설계 의견) · 스킵(의도적 설계)",
      "트래커 추상화 : Asana 직접 호출을 '이슈 트래커 연산' 13개로 모아 두고 Jira 전환 시 구현부만 교체 (17개 커맨드 파일 무수정)",
      "작업 히스토리 학습 : 분석 계획 md를 축적해 다음 작업에서 유사 사례를 자동 참고, 실행 이벤트는 JSONL 로그로 영구 기록",
      "병렬 실행 : git worktree로 태스크별 독립 폴더 → 여러 터미널에서 동시 진행",
      "팀별 분기 : 프론트오피스 / 버티컬 / 백오피스 / PO·PIMS / WMS의 배포 방식 · QA 양식 · 레포 차이를 team-pack 설정으로 흡수, 다른 팀 레포가 섞인 이슈는 그 팀 규칙으로 자동 라우팅",
    ],
  },
  {
    title: "📍성과",
    list: [
      "태스크 1건당 비개발 반복 업무 약 80% 절감 (약 60분 → 10~15분), 프론트오피스 8명 기준 연 864시간 절감 (2026.04 측정)",
      "커맨드 활용률 92.5% · 완전 자동화 성공률 약 50% (2026.04) → Night 모드에서는 사람이 붙어 있는 시간 0",
      "Night 모드 3주 실측 (2026.11.13 - 12.04) : 등급 판정 53건 · 야간 실행 21건 → 완주 14건 · QA 통과 5건, 하룻밤 8건 연속 완주(1시간 27분, 사람 개입 0회)",
      "서치앤디스커버리 스쿼드 11명 전원 상시 사용, 신규 입사자 5명 무(無)러닝커브 온보딩 → Jira 전환 후 5주간(2026.11.16 - 12.22) 169건 처리, 누적 6개 스쿼드 약 22명 사용",
      "2026.03 버티컬 → 2026.10 백오피스 → 2026.11 PO/PIMS → 2026.12 WMS 확산, Core plugin + 팀별 team-pack 구조로 6개 스쿼드 운영 중",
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
      "2026.11부터 팀원 기여 합류 : /watch 질문 대기 · 설계 판단 A/B · 강제 실행 라벨 · /deploy 운영 배포 · 야간 MR 코드리뷰 자동화 · 이슈당 에이전트 병렬 실행(팀원 MR 6건+). Core 설계 · 코드리뷰 · 머지 · Confluence 가이드 · 마켓플레이스 배포는 본인 담당",
      "팀 마켓플레이스(front-office-marketplace) 플러그인 12종 중 하나로 배포. 동료가 만든 kop-code-review(2차 코드리뷰 · 야간 MR 리뷰) · kop-task-grade(난이도 등급 판정) 플러그인과 figma-to-ui(피그마 시안 읽기) · rn-impact(앱 영향 판정) 스킬을 /analyze · /build · /watch · 야간 체인의 코어 단계로 연동",
      "6개 스쿼드 약 22명이 업무에 사용하며 피드백 → 버전별 반영",
    ],
  },
];

export const everAfterStats = [
  { value: "₩7,960,000", label: "누적 매출 · 46건 유료 납품 (2026.12 말 기준)" },
  { value: "3종", label: "웨딩 · 프로포즈 · 아이 생일 영상" },
  { value: "14장면", label: "캐릭터 → 스토리보드 → 이미지 → 영상" },
  { value: "2026.04 ~", label: "실운영 9개월 · n8n 21노드 → 웹 관리자" },
];

export const everAfterData = [
  {
    title: "📍서비스 흐름 (고객 → 운영자)",
    list: [
      "고객 폼 : 신랑 · 신부 사진과 외모 · 직업 · 취미, 러브스토리(첫 만남 · 고백 · 시련 · 전환점) 등 50여 개 항목을 공개 폼으로 수집 (영문 폼 별도)",
      "1. 캐릭터 : 사진 + 외모 묘사를 Gemini로 디즈니 픽사 스타일 캐릭터로 생성 → 캐릭터 시트(표정 · 각도)로 일관성 고정 → 운영자 승인",
      "2. 스토리보드 : 3파트 구조 14장면 + 엔딩 보너스. 장면별 묘사 · 카메라 무브 · 분위기 · 한/영 나레이션을 LLM이 작성 → 장면 단위 편집 · 재생성",
      "3. 이미지 : 장면마다 캐릭터 시트를 레퍼런스로 첨부해 16:9 이미지 생성 → 장면별 승인 / 피드백 재생성",
      "4. 영상 : 승인된 이미지를 첫 프레임으로 image-to-video 생성, 카메라 컨트롤 지정 → 나레이션 TTS(3종 목소리) 합성 → 다운로드 · 납품",
    ],
  },
  {
    title: "📍관리자 페이지 (Next.js)",
    list: [
      "대시보드 : 상태별 주문 목록 · 컨펌 대기 수 · 누적 매출 · 유입 경로 통계",
      "주문 상세 : 5단계 Step Progress, 단계마다 승인 / 재생성 / 피드백 프롬프트, 장면 상세 모달에서 모든 필드 편집",
      "달력 : 결혼일 · 제작 시작일 · 마감일 · 유튜브 업로드 여부 표시, 사전 주문 등록 → 폼 제출 시 자동 매칭",
      "포트폴리오 : 완성 영상 업로드 · 공개 목록, 게스트(읽기 전용) 모드로 외부 공유",
      "대용량 처리 : 사진 · 영상은 presigned URL로 브라우저 → S3 직접 업로드, 다운로드는 스트리밍 패스스루로 서버리스 메모리 한계 우회",
    ],
  },
  {
    title: "📍만들면서 배운 것",
    list: [
      "n8n → 웹앱 전환 : 텔레그램 버튼 컨펌으로 시작해 57노드까지 커진 n8n 파이프라인을, 장면별 개별 컨펌이 필요해지자 Supabase 상태 모델 + Next.js 관리자로 옮김. 생성 호출은 웹 API가 직접, n8n은 배치 트리거만",
      "캐릭터 일관성 : 매 장면 얼굴이 바뀌는 문제를 레퍼런스 이미지 → 캐릭터 JSON 묘사 → 캐릭터 시트 순으로 단계적으로 해결",
      '프롬프트 운영 : "이미지 = 영상의 첫 프레임" 규칙, 고정 장면(1 · 3 · 엔딩) 프롬프트, 부정문 대신 긍정문, 안전 필터 우회 문구 정리를 커밋 단위로 축적',
      "TTS 디버깅 : 특정 음성에서 2시간짜리 애드립이 붙는 현상을 stability 값과 문장 끝 기호 조합으로 재현해 수정",
      "영상 종류 확장 : 웨딩 코드는 건드리지 않고 storyboard / image / video 핸들러를 종류별 파일로 분리하는 dispatch 구조로 프로포즈(2026.04) · 아이 생일(2026.09) 라인 추가",
    ],
  },
  {
    title: "📍기술 스택",
    list: [
      "Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · Vercel",
      "Supabase (Postgres · RLS · orders/scenes 상태 모델), AWS S3 (presigned PUT · 캐시 제어)",
      "Google Gemini (스토리보드 · 이미지 생성 · 외모 번역), ElevenLabs (eleven_v3 · Voice Design), Kling via PiAPI → Grok Imagine (image-to-video)",
      "n8n (Docker · ngrok) 파이프라인 v1, Telegram Bot · Google Drive / Sheets / Forms · Notion (초기 운영 도구)",
      "Claude Code로 야간 배치 작업 · 리팩터링 수행 (OVERNIGHT_REPORT 기반 운영)",
    ],
  },
  {
    title: "📍작업 기여도",
    list: [
      "기획 · 브랜딩 · 파이프라인 설계 · 관리자 웹 개발 · 고객 응대 · 영상 납품까지 1인 운영 (100%)",
      "본인 결혼식 식전 영상을 직접 만든 경험을 상품화 → 2026.04 운영 시작, 2026.12 말 기준 누적 46건 유료 납품 · 매출 ₩7,960,000",
      "판매 · 유입 채널 : 인스타그램 · 유튜브, 고객 폼의 유입 경로 선택지로 채널별 유입 집계",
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
