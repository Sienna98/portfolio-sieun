export type ExperienceStat = {
  value: string;
  label: string;
  note?: string;
};

export type ExperienceIssue = {
  title: string;
  problem: string;
  solution: string;
  link?: { label: string; href: string };
};

export type ExperienceLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ExperienceImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ExperienceItem = {
  title: string;
  date: string;
  role?: string;
  summary?: string;
  stats?: ExperienceStat[];
  badges?: string[];
  highlights?: string[];
  issues?: ExperienceIssue[];
  links?: ExperienceLink[];
  images?: ExperienceImage[];
  skills?: string[];
};

export type ExperienceCompany = {
  title: string;
  date: string;
  team: string;
  overview?: ExperienceStat[];
  contents: ExperienceItem[];
};

export const ExperienceList: ExperienceCompany[] = [
  {
    title: "퍼플아이오",
    date: "2023.02 - 현재 재직중",
    team: "프로젝트 개발팀/프론트개발",
    overview: [
      { value: "533건", label: "머지된 MR (2023 - 2026)" },
      { value: "7개", label: "참여 프로젝트 · 스쿼드\n(2023 - 2026 누적)" },
      { value: "6개 스쿼드", label: "AI 워크플로우 확산" },
      { value: "AX 대상", label: "2026.04 사내 1등" },
    ],
    contents: [
      {
        title: "AI 개발 워크플로우 자동화 — KOP-Workflow",
        date: "2026.02 - 현재",
        role: "Claude Code 플러그인 · 주도 개발 · 6개 스쿼드 확산",
        summary:
          "Jira · GitLab · Slack · ArgoCD를 오가던 17단계 반복 업무를 커맨드 3개로 압축하고, 퇴근 전 /watch 한 줄로 쉬운 이슈를 밤새 무인 처리하는 Night 모드까지 확장",
        stats: [
          {
            value: "80%",
            label: "태스크당 비개발 업무 절감",
            note: "60분 → 10~15분",
          },
          {
            value: "864시간",
            label: "연간 절감 (프론트오피스 8명 기준)",
          },
          {
            value: "14 / 21건",
            label: "Night 모드 무인 완주",
            note: "3주 실측 · QA 통과 5건",
          },
          {
            value: "약 22명",
            label: "6개 스쿼드 사용",
            note: "릴리즈 30+회",
          },
        ],
        badges: [
          "2026.04 사내 AX 프로젝트 대상(1등)",
          "2026.11 AX 드림팀상 제출",
          "테크토크 · 타운홀 발표",
        ],
        highlights: [
          "커맨드 체인 : /setup → /analyze → /build → /done · 14단계 셀프리뷰(병렬 서브에이전트) · 리뷰봇 댓글 3분류",
          "Night 모드 : 난이도 1~5 자동 판정 → 등급 1·2만 밤새 MR · 스테이징 · 코드리뷰 요청까지, 모르면 A/B 질문 댓글 후 재개",
          "Asana → Jira 전환 : 트래커 호출을 연산 13개로 추상화해 전환일에 전 스쿼드 동시 이관",
          "Core plugin + 팀별 team-pack : 프론트오피스 → 버티컬 → 백오피스 → PO/PIMS → WMS",
        ],
        links: [{ label: "상세 보기 · Projects › KOP Workflow", href: "/KopWorkflow" }],
        images: [
          {
            src: "/images/kop-workflow-night-2.png",
            alt: "KOP-Workflow Night 모드 — /watch 한 줄이 밤새 하는 일",
            width: 700,
            height: 380,
          },
        ],
        skills: [
          "Claude Code (Plugin / Command / Skill / Sub-agent)",
          "Jira · Asana API",
          "GitLab CLI & API",
          "Slack Bot",
          "ArgoCD",
          "Google Workspace CLI",
          "Python",
          "Playwright",
          "git worktree",
        ],
      },
      {
        title: "서치앤디스커버리 스쿼드 (코오롱몰 운영/개편)",
        date: "2025.05 - 현재",
        role: "상품 상세 · 세일 · 브랜드관 · 하단 탭바 영역 담당",
        summary:
          "탐색과 구매 전환이 일어나는 영역의 대형 개편 3건을 완주하면서 상시 운영을 병행. 2026년부터는 KOP-Workflow로 셋업 → 개발 → 리뷰 → 배포 → QA 수행",
        stats: [
          {
            value: "398건",
            label: "머지된 MR",
            note: "2025.01 - 2026.10 · web 274 / api 59 / cms 65",
          },
          {
            value: "238 커밋",
            label: "세일 개편 단일 프로젝트",
            note: "GNB + 6개 구좌 · web + CMS",
          },
          {
            value: "3건",
            label: "대형 개편 완주",
            note: "상품 상세 · 세일 · 이중탭바",
          },
        ],
        highlights: [
          "상품 상세 개편 · 2025.11-26.03 : 전면 개편 + 앱 웹뷰 → SPA 전환, 색상 정보 프리페치 캐싱으로 재조회 제거",
          "세일 개편 · 2026.04-06 : 세일 GNB + 타임딜 · 주목 브랜드 · AI 기획전 등 6개 구좌를 프론트와 CMS 양쪽에서 설계 · 구현",
          "이중탭바 + 탑버튼 · 2026.07-08 : 흩어진 탑버튼 전수조사 → 공통 컴포넌트, RN 네이티브 탭바 전환 대응",
          "운영 · 품질 : 믹스패널 이벤트 체계, Playwright E2E 가이드, CMS 운영 기능(룩북 카탈로그 · 매거진 텍스트 등) 확장",
        ],
        issues: [
          {
            title: "앱 툴바 연타 시 500 에러 + 재시도 무한 실패",
            problem:
              "앱에서 하단 툴바를 빠르게 전환하면 에러 페이지로 빠지고 재시도해도 계속 재발. 브라우저에서는 재현 불가.",
            solution:
              "앱 브릿지 객체는 주입됐지만 하위 UI 모듈이 초기화되기 전 찰나에 TypeError가 나는 것이 원인. 접근 경로 끝까지 옵셔널 체이닝으로 가드하고, 재시도 버튼은 reset() 대신 전체 새로고침으로 바꿔 Apollo / React-Query 싱글톤 캐시까지 초기화.",
          },
          {
            title: "앱 내 상품 상세 진입 속도",
            problem:
              "상품 상세 이동마다 새 웹뷰가 뜨고 색상 옵션을 고를 때마다 추가 조회가 발생.",
            solution:
              "PoC로 SPA 전환 가능성을 검증한 뒤 운영 적용. 색상별 상세 정보를 Apollo 캐시에 프리페치해 옵션 전환 시 재조회를 없앰.",
          },
          {
            title: "Panda CSS 모바일 스타일 HMR 누락",
            problem:
              "개발 서버에서 모바일 전용 스타일 수정이 간헐적으로 반영되지 않아 팀원마다 재시작으로 우회.",
            solution:
              "Panda 코드젠과 PostCSS watcher의 race condition임을 재현 절차와 함께 문서화해 팀에 공유하고 실행 순서를 고정.",
          },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js App Router",
          "Panda CSS",
          "Apollo / GraphQL",
          "react-query",
          "Playwright",
          "Mixpanel",
          "Claude Code",
        ],
      },
      {
        title: "전시 스쿼드 (운영)",
        date: "2024.10 - 2025.04",
        role: "코오롱몰 전시 영역 운영 · UI/UX 개편",
        summary:
          "콘텐츠 중심 UI를 상품 중심 UI로 바꾸는 모바일 홈 · 브랜드관 개편. 믹스패널로 개편 전후를 수치로 검증",
        stats: [
          {
            value: "7.8 → 12.0%",
            label: "메인 콘텐츠 클릭률",
          },
          {
            value: "23.4 → 18.0%",
            label: "탭바 즉시 이탈률 (감소)",
          },
          {
            value: "25 → 31%",
            label: "브랜드관 상품 전환율",
          },
        ],
        highlights: [
          "모바일 홈 개편 : 메인 배너 축소로 하단 콘텐츠 노출, 신규 배너 컴포넌트 개발",
          "모바일 브랜드관 전체 개편 : 자사 브랜드는 세일즈 패널 + 카테고리, 입점 브랜드는 인스타그램형 UI. CMS 입력 항목도 브랜드 유형별로 정비",
          "믹스패널 연동으로 체류 시간 · 클릭률 등 행동 데이터 확보",
        ],
        issues: [
          {
            title: "브랜드명 길이에 따른 폰트 사이즈 깜빡임",
            problem:
              "헤더 브랜드명이 영역보다 길면 폰트를 줄여야 했는데, 렌더 후 너비를 재서 줄이면 큰 글자가 먼저 보였다 작아지는 깜빡임이 발생.",
            solution:
              "영문만 들어오는 구조라 알파벳별 너비를 맵으로 미리 기록해 두고, 텍스트로 예상 너비를 계산해 렌더 전에 작은 폰트를 바로 적용.",
          },
        ],
        images: [
          { src: "/images/brand.webp", alt: "코오롱몰 브랜드관", width: 700, height: 350 },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js App Router",
          "Panda CSS",
          "react-hook-form",
          "react-query",
          "Storybook",
        ],
      },
      {
        title: "BX 프로젝트 (코오롱몰 전체 리뉴얼)",
        date: "2024.01 - 2024.09",
        role: "Next.js 14 App Router 신규 구축",
        summary:
          "CSR · SSR · RSC의 장단점을 분석해 화면별 최적 렌더링 방식을 적용한 코오롱몰 전체 리뉴얼",
        stats: [
          { value: "20%", label: "리뉴얼 전 대비 페이지 로딩 개선" },
          { value: "3편", label: "App Router · 렌더링 전략 블로그" },
          { value: "E2E", label: "비회원 구매 플로우 테스트 + 가이드" },
        ],
        highlights: [
          "로그인 · 아이디 찾기 · 비밀번호 변경 · 회원가입 등 인증 플로우 설계 · 구현",
          "배송 조회 팝업을 웹 · 모바일웹 · 앱에서 동일하게 동작하도록 크로스 브라우징",
          "무한 스크롤 래플 진행 현황 페이지, 유틸 단위 테스트 + E2E 테스트 가이드 작성",
        ],
        issues: [
          {
            title: "개정 날짜별로 쌓이는 개인정보 처리방침",
            problem:
              "약관 전문이 하드코딩된 파일이라 개정마다 경로를 새로 만들고, 선택한 날짜 하나만 보는데 전체 텍스트를 한 번에 로드.",
            solution:
              "Dynamic Routes로 날짜별 디렉터리를 매핑하고 Dynamic Import로 필요한 시점에만 해당 약관을 로드. 로딩 UI 추가.",
            link: {
              label: "블로그",
              href: "https://velog.io/@tldms0827/NextJS-dynamic-import-%EC%82%AC%EC%9A%A9%ED%95%B4%EB%B3%B4%EA%B8%B0",
            },
          },
          {
            title: "서브 페이지에서만 터지는 useContext 에러",
            problem:
              "CMS의 투명 헤더 값을 context로 받아 헤더 스타일을 바꾸는 로직이 메인에서는 되고 서브 페이지에서는 context 에러.",
            solution:
              "메인 layout만 Provider로 감싸져 있던 것이 원인. 메인 · 서브가 공통으로 쓰는 Provider를 상위에 추가.",
            link: {
              label: "블로그",
              href: "https://velog.io/@tldms0827/%EC%8B%A4%EB%AC%B4%EC%97%90%EC%84%9C-%EB%B0%9C%EA%B2%AC%ED%95%9C-useContext-%EA%B8%B0%EC%8A%B9%EC%A0%84%EA%B2%B0",
            },
          },
        ],
        links: [
          {
            label: "App Router with Next.js 13",
            href: "https://velog.io/@tldms0827/App-Router-with-Next.js-13",
            external: true,
          },
          {
            label: "CSR · SSR · RSC 알아보기",
            href: "https://velog.io/@tldms0827/Next.jsCSRSSRRSC-%EC%95%8C%EC%95%84%EB%B3%B4%EA%B8%B0",
            external: true,
          },
        ],
        images: [
          { src: "/images/kolonmall.png", alt: "코오롱몰", width: 700, height: 350 },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js App Router",
          "Panda CSS",
          "react-hook-form",
          "react-query",
          "vitest",
          "Playwright",
          "Storybook",
        ],
      },
      {
        title: "코오롱몰 마이페이지 이관",
        date: "2023.11 - 2023.12",
        role: "HBS(Java) → React + TypeScript 마이그레이션",
        stats: [
          { value: "50%", label: "유지보수 시간 단축" },
          { value: "zustand", label: "페이지 공통 상태 설계" },
        ],
        highlights: [
          "배송지 목록 수정 · 추가 · 삭제 팝업, 주문 후 배송 전 배송지 변경 기능",
        ],
        skills: ["React", "TypeScript", "Next.js", "Styled-Components", "zustand"],
      },
      {
        title: "버티컬 사이트 (이커머스) 운영/구축",
        date: "2023.07 - 2023.10",
        role: "브랜드 사이트 4곳 리뉴얼 · 신규 컴포넌트",
        stats: [
          {
            value: "4개 사이트",
            label: "24/7 series · 바이시리즈 · 더카트골프 · 코오롱스포츠",
          },
          { value: "3.0 리뉴얼 2건", label: "바이시리즈 · 더카트골프" },
          { value: "장애 회고 1건", label: "사내 공유 → 테스트 절차 개선" },
        ],
        highlights: [
          "24/7 series : Swiper 커스텀 동영상 자동재생 숏폼 컴포넌트 + CMS 유지보수 기능",
          "바이시리즈 3.0 : Crema 리뷰 라이브러리 제거 → 자체 PIMS 리뷰 시스템 적용",
          "더카트골프 3.0 : 상품 목록 · 사이드바 · GNB 리뉴얼, 화면 설계서 · CMS 매뉴얼 작성",
          "코오롱스포츠 온라인 수선센터 : 50주년 로고 인트로 모션 · 숏폼 · 리뷰 슬라이드",
        ],
        issues: [
          {
            title: "대용량 고화질 동영상 업로드",
            problem:
              "현업이 준 영상 용량이 너무 커 업로드 시간과 서버 비용 문제. 화질을 낮출 수도 없는 상황.",
            solution:
              "서버 업로드 대신 유튜브 채널 업로드 + iframe 팝업 방식을 제안하고 기존 동영상 컴포넌트를 수정. 화질 유지 + 서버 비용 절감.",
          },
          {
            title: "loop 슬라이드에서 다음 슬라이드 미노출",
            problem: "Swiper 커스텀 숏폼에서 loop 설정 시 다음 슬라이드가 비어 보임.",
            solution: "loopedSlides로 슬라이드 일부를 미리 복제해 무한 루프를 매끄럽게 처리.",
          },
          {
            title: "엣지 케이스를 빠뜨린 개발자 테스트 (장애)",
            problem:
              "한 페이지 4개 노출 슬라이드를 5개 이상 아이템으로만 테스트해, 배포 후 아이템 1페이지일 때 null 처리 로직에서 에러.",
            solution:
              "에러 시각과 추가된 컴포넌트를 대조해 원인 컴포넌트를 특정 → 운영에서 제거 → 스테이징 동일 조건 재현. 장애 회고를 사내 공유하고 테스트 전 엣지 케이스 리스트업을 절차화.",
          },
        ],
        links: [
          {
            label: "코오롱스포츠 수선센터",
            href: "https://www.kolonsport.com/Rebirth",
            external: true,
          },
          {
            label: "수선센터 인트로",
            href: "https://www.kolonsport.com/Repair/Intro",
            external: true,
          },
        ],
        images: [
          { src: "/images/vertical.png", alt: "버티컬 사이트", width: 670, height: 350 },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js",
          "Styled-Components",
          "Storybook",
          "Framer-motion",
        ],
      },
      {
        title: "사내 자리예약 시스템 해커톤",
        date: "2023.05",
        role: "게더타운 컨셉의 자율좌석 · 회의실 · 안마의자 예약",
        summary:
          "직원이 늘면서 자율좌석을 찾고 예약하는 일이 불편해지자, 회사 도면을 게더타운처럼 시각화해 자리를 바로 예약하는 시스템을 해커톤에서 개발",
        stats: [
          { value: "2위 / 7팀", label: "해커톤 순위" },
          { value: "인기상 1위", label: "창의성 · 실용성" },
        ],
        highlights: [
          "회사 도면 위에서 클릭 한 번으로 예약하는 자율좌석 · 회의실 · 안마의자 예약과 게시판 기능 구현",
          "처음 보는 사람도 바로 예약할 수 있는 UI/UX 설계와 프론트엔드 구현 담당",
          "7개 팀 중 2위, 인기상 1위로 창의성과 실용성을 함께 인정받음",
        ],
        links: [
          {
            label: "퍼플아이오 해커톤 칼럼",
            href: "https://yozm.wishket.com/magazine/detail/2490/",
            external: true,
          },
        ],
        images: [
          { src: "/images/purple-place-1.webp", alt: "purple place", width: 620, height: 350 },
        ],
        skills: ["React", "TypeScript", "Next.js", "Styled-Components"],
      },
      {
        title: "스웨덴 전기바이크 브랜드 Cake",
        date: "2023.02 - 2023.04",
        role: "국내 첫 도입 웹사이트 구축 · 시승 예약 시스템",
        highlights: [
          "메인 패럴렉스 · 바이크 슬라이드 등 인터랙션 모션 구현",
          "시승 예약 플로우 개발",
        ],
        issues: [
          {
            title: "커스텀 페이지네이션 2종 + loop에서 activeIndex 오류",
            problem: "loop 옵션에서 activeIndex가 실제 슬라이드와 어긋남.",
            solution: "loop 전용 realIndex로 교체.",
          },
        ],
        skills: ["React", "TypeScript", "Next.js", "Styled-Components", "Framer-motion"],
      },
    ],
  },
  {
    title: "애비로드커뮤니케이션즈",
    date: "2021.09 - 2023.02",
    team: "개발팀/웹 퍼블리셔",
    contents: [
      {
        title: "현대카드 웹/모바일웹/앱 운영",
        date: "2022.01 - 2023.01",
        highlights: [
          "메인 배너 · GNB · 카드 목록 · 사이드바 등 메인 컴포넌트 유지보수",
          "CMS로 이벤트 추가 · 수정 · 종료 처리, 앱 퍼블리싱 디바이스별 크로스 브라우징",
        ],
        skills: ["HTML", "SCSS", "jQuery"],
      },
      {
        title: "비씨카드 ARS 모바일웹 구축",
        date: "2021.09 - 2021.12",
        highlights: [
          "고객센터 연결 시 접속하는 '보이는 ARS' 모바일웹 반응형 구축",
          "웹 접근성을 고려한 시맨틱 마크업",
        ],
        skills: ["HTML", "CSS", "jQuery"],
      },
    ],
  },
  {
    title: "앤스시스템",
    date: "2021.02 - 2021.08",
    team: "개발팀/웹 퍼블리셔",
    contents: [
      {
        title: "자사 웹/모바일 퍼블리싱 · 쇼핑몰 운영 · 웹디자인",
        date: "2021.02 - 2021.08",
        highlights: [
          "자사 프로젝트 소개 사이트 · 신규 앱 디자인/퍼블리싱",
          "카페24 쇼핑몰 운영 퍼블리싱, 로고 · 배너 등 브랜드 비주얼 디자인",
        ],
        images: [
          { src: "/images/ns-system.png", alt: "앤스시스템", width: 850, height: 250 },
        ],
        skills: ["HTML", "CSS", "jQuery", "카페24", "Bootstrap", "Photoshop", "Illustrator", "Adobe XD"],
      },
    ],
  },
];
