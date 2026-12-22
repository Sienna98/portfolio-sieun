/* eslint-disable react/jsx-key */

const IssueLabel = ({ label }: { label: "문제" | "해결" }) => (
  <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
    <span className="z-10 relative font-semibold"> [{label}] </span>
    <span className="absolute bottom-0 left-0 h-full bg-[#baffda] w-full" />
  </span>
);

export const ExperienceList = [
  {
    title: "퍼플아이오",
    date: "2023.02 - 현재 재직중",
    team: "프로젝트 개발팀/프론트개발",
    contents: [
      {
        title: "AI 개발 워크플로우 자동화 — KOP-Workflow (주도 개발 · 5개 파트 확산)",
        date: "2026.02 - 현재",
        list: [
          {
            subTitle: "[프로젝트 개요]",
            contents: [
              "Jira(舊 Asana) · GitLab · Slack · ArgoCD · Google Workspace를 오가며 태스크 1건당 약 1시간이 걸리던 17단계 반복 업무를 Claude Code 플러그인 커맨드 3개로 압축하고, 이후 퇴근 전 /watch 한 줄로 쉬운 이슈를 밤새 무인 처리하는 Night 모드까지 확장한 개발 워크플로우 자동화 도구",
              "사내 테크토크에서 아이디어를 얻어 워크샵 당일 약 4시간 만에 v1을 완성하고, 파트원 실사용 피드백을 반영하며 v3.8.1까지 30여 회 릴리즈. 2026.11부터는 팀원의 MR · 스킬 기여를 받아 Core 설계 · 리뷰 · 릴리즈를 주도하며 함께 운영 중",
            ],
          },
          {
            subTitle: "[주요 업무]",
            contents: [
              "커맨드 설계 : /my → /setup → /analyze → /build → /done → /merge(+ /fix) 로 이어지는 이슈 라이프사이클을 자연어 스펙(.md)으로 정의하고 auto 모드로 자동 체이닝",
              "AI 에이전트 품질 설계 : 14단계 셀프 코드리뷰(4묶음 병렬 서브에이전트), AI 리뷰봇 댓글 3단계 분류(자동 수정/사용자 확인/스킵), 기획서(Google Docs) · Figma 시안 자동 분석 → 코드 작성, 작업 계획 히스토리 축적으로 유사 사례 재활용",
              "Night 모드 (2026.11~) : 퇴근 전 /watch 한 줄 → 미시작 이슈 난이도 1~5등급 자동 판정 → 등급 1·2만 큐에 넣어 setup → analyze → build → done을 사람 확인 없이 연쇄 실행. 모르는 건 추측 대신 요청자를 멘션한 A/B 질문 댓글을 남기고 다음 이슈로, 답이 달리면 멈춘 자리부터 재개",
              "무인 실행 안전장치 : ABORT 규약(추측 금지 · 붙였던 라벨 되돌림), 결과 라벨 상태기계(끝남/답변 대기/멈춤/밤에 안 함), 세션 heartbeat 자가 복구(끊김 시 20분 내 재개), 되돌리기 쉬운 범위(브랜치 · MR · 스테이징)까지만 자동 — 리뷰 · 머지 · 운영 배포는 사람",
              "Asana → Jira 전환 (2026.11) : 17개 커맨드 파일의 트래커 호출을 '이슈 트래커 연산' 13개로 먼저 추상화한 뒤 구현부만 교체해 전환일에 전 파트 동시 이관. 라벨 기반 단계 상태 관리, QA 공용 스페이스 티켓 연동",
              "파트별 확산 : 프론트오피스 → 버티컬(2026.03) → 백오피스(2026.10) → PO/PIMS(2026.11) → WMS(2026.12). Core plugin + 파트별 team-pack 구조로 레포 · 배포 방식 · 리뷰 채널 · QA 절차 차이를 설정 파일 하나로 흡수, 새 파트 추가는 질문지 회신 → 설정 1~2일 → 파일럿 1건",
              "측정 : /stats 커맨드로 Jira 라벨 이력 · GitLab MR만으로 사이클타임 · 등급별 소요 · 리뷰/QA 대기를 집계하는 단일 HTML 대시보드 생성(팀원 PC 파일 불필요)",
              "병렬 작업 구조 : git worktree 기반 태스크별 독립 작업 폴더로 여러 터미널 동시 진행, 멀티 레포(WEB/API/CMS) MR 동시 생성",
              "운영/공유 : GitLab CLI 전면 전환, 버전별 Confluence 가이드 자동 업로드, 파트 공유 미팅(2026.02) · 테크토크(2026.03) · 타운홀 발표, 사내 AX 프로젝트 2회 제출(2026.04 대상 수상 · 2026.11 Night 모드)",
              "후속 스킬 : 태스크 트리를 읽어 Playwright로 자동 검증하고 결과를 기록하는 /dev-test 스킬 개발(2026.05~) → 회사 스킬 허브(purple-skills) 기여. 팀원이 만든 figma-to-ui · rn-impact 스킬을 /analyze · /build 단계에 연동",
            ],
          },
          {
            subTitle: "[성과]",
            contents: [
              "태스크 1건당 비개발 반복 업무 약 80% 절감 (약 60분 → 10~15분), 파트 8명 기준 연 864시간 절감 (2026.04 측정)",
              "커맨드 활용률 92.5%, 사용자 개입 거의 없이 완주하는 완전 자동화 성공률 약 50% → Night 모드에서는 사람이 붙어 있는 시간 0",
              "Night 모드 3주 실측 (2026.11.13 - 12.04) : 등급 판정 53건 · 야간 실행 21건 → 사람 개입 없이 완주 14건 · QA 통과 5건. 하룻밤 8건 연속 완주(1시간 27분, 개입 0회)",
              "Jira 전환 후 3주간 5개 파트 11명 사용 · 3명이 Night 모드 실행. 11~12월 릴리즈 11회에 팀원 MR 6건 + 스킬 2종 반영",
              "2026.04 사내 AX 프로젝트 대상(1등) 수상 · 2026.11 AX 드림팀상 개인 부문 제출(Night 모드)",
              <a
                href="/KopWorkflow"
                className="text-[#969696] border-b border-gray-600"
              >
                상세 보기 (Side Project › KOP Workflow)
              </a>,
            ],
          },
        ],
        images: [
          {
            src: "/images/kop-workflow-2.png",
            alt: "KOP-Workflow 17단계 → 3커맨드",
            width: 700,
            height: 380,
          },
          {
            src: "/images/kop-workflow-night-2.png",
            alt: "KOP-Workflow Night 모드 — /watch 한 줄이 밤새 하는 일",
            width: 700,
            height: 380,
          },
        ],
        skills: [
          "Claude Code (Plugin / Custom Command / Skill / Sub-agent)",
          "Jira REST API",
          "Asana API",
          "GitLab CLI & API",
          "Slack Bot",
          "ArgoCD API",
          "Google Workspace CLI",
          "Python (집계 스크립트)",
          "Playwright",
          "git worktree",
        ],
      },
      {
        title: "서치앤디스커버리 스쿼드(코오롱몰 운영/개편)",
        date: "2025.05 - 현재",
        list: [
          {
            subTitle: "[프로젝트 개요]",
            contents: [
              "코오롱몰에서 상품 탐색과 구매 전환이 일어나는 영역(상품 상세, 세일, 브랜드관, 하단 탭바)의 운영과 개편을 담당",
              "2026년부터는 직접 만든 KOP-Workflow로 셋업 → 개발 → 리뷰 → 배포 → QA를 수행하며 대형 개편과 상시 운영을 병행",
            ],
          },
          {
            subTitle: "[주요 업무]",
            contents: [
              "상품 상세 개편 (2025.11 - 2026.03) : 투명 헤더 · 메인 이미지 배너 · 옵션/버튼 영역 리팩토링 · 결제 혜택 · 타임딜 · 탭 영역을 전면 개편하고 믹스패널 이벤트 설계. 앱 웹뷰 → SPA 전환 PoC 후 운영 적용, 색상 정보 프리페치 캐싱으로 진입 속도 개선",
              "세일 개편 (2026.04 - 2026.06) : 세일 전용 GNB + 6개 구좌(타임딜 · 주목 브랜드 · 좋아요 브랜드 할인 · 쿠폰 인기 상품 · AI 기획전 · 전체 세일) + 타임딜 베스트 상세를 프론트(kop-bx)와 CMS(kop-bx-cms) 양쪽에서 설계 · 구현 · QA · 운영 반영 (커밋 238건)",
              "모바일 이중탭바 + 전역 플로팅 탑버튼 (2026.07 - 2026.08) : 하단 탭바를 이중탭바(morph) 구조로 개편하고, 페이지마다 제각각이던 플로팅 탑버튼을 전수조사해 공통 컴포넌트로 통합. 앱 파트의 RN 네이티브 탭바 전환에 맞춰 앱/웹 노출 분기 처리",
              "믹스패널 이벤트 체계 (2025.07 - 2025.12) : 세일 · 상품 상세 · 브랜드관 이벤트 수집, 그로스팀 택소노미 정합, 주문 완료 할인항목별 속성 수집",
              "테스트 도입 (2025.01 - 2026.02) : 앱 버전 체크 유틸 단위 테스트, 비회원 바로구매/장바구니 구매 Playwright E2E 테스트와 작성 가이드 제작, v2 전체 플로우 검증",
              "CMS 운영 편의 기능 확장 : 룩북형 이미지 카탈로그, 매거진 텍스트 타입, 상단 배너 텍스트형, 상품 리스트 다중 선택 이동, 슬라이드 템플릿 더보기 설정, 미리보기 컴포넌트 분리",
              "장애/UX 안정화 : API 타임아웃 조정 + Pull to Refresh 페이지별 제어, 500 에러 페이지 재시도 개선, 헬리녹스웨어 브랜드관 전략 탭 긴급 대응, 엠블럼 우선순위 정리",
            ],
          },
          {
            subTitle: "[성과]",
            contents: [
              "2025.01 - 2026.10 머지된 MR 398건 (kop-bx 274 · kop-bx-api 59 · kop-bx-cms 65)",
              "세일 개편 운영 배포 직후 회귀 이슈 6건을 당일~익일 내 순차 수정하며 서비스 안정성 유지",
              "상품 상세 SPA 전환 + 캐싱으로 앱 내 상품 상세 진입 시 재조회 제거",
            ],
          },
          {
            subTitle: "이슈 해결하기",
            contents: [
              <div className="leading-6">
                <IssueLabel label="문제" />
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;앱 툴바 연타 시 500 에러 + 재시도 무한 실패 :&nbsp;
                  </span>
                  앱에서 하단 툴바 탭을 빠르게 전환하면 에러 페이지로 빠지고,
                  &quot;다시 시도하기&quot;를 눌러도 계속 에러가 재발하는
                  현상이 있었음. 브라우저에서는 재현되지 않아 원인 파악이
                  어려웠음.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <IssueLabel label="해결" />
                <span>
                  &nbsp;Pull to Refresh 제어 코드에서 옵셔널 체이닝이 앱 브릿지
                  객체에만 걸려 있어, 객체는 주입됐지만 하위 UI 모듈이 아직
                  초기화되지 않은 찰나에 TypeError가 발생하는 것이 근본 원인이었음.
                  브라우저는 앱 브릿지 자체가 없어 early return 되므로 재현되지
                  않았던 것. 접근 경로 끝까지 옵셔널 체이닝으로 가드해 준비
                  전에는 안전하게 no-op 되도록 하고, 재시도 버튼은 React의
                  reset() 대신 전체 새로고침으로 바꿔 클라이언트 싱글톤
                  캐시(Apollo/React-Query)까지 초기화되도록 재설계함.
                </span>
              </div>,
              <div className="leading-6 mt-4">
                <IssueLabel label="문제" />
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;앱 내 상품 상세 진입 속도 :&nbsp;
                  </span>
                  모바일 앱에서 상품 상세로 이동할 때마다 새 웹뷰가 뜨는 구조라
                  진입이 느리고, 색상 옵션을 선택할 때마다 추가 조회가 발생함.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <IssueLabel label="해결" />
                <span>
                  &nbsp;action-link 기반 SPA 페이지 전환 PoC를 수행해 테스트 후
                  운영에 적용. 뒤로가기는 라우터 히스토리 유무에 따라
                  router.back()과 앱 네비게이션 pop을 분기해 앱 내 이동
                  정합성을 유지함. 색상 정보는 상세 진입 시 Apollo로 미리
                  조회·캐싱(PC/MO)해 선택 시 추가 로딩 없이 즉시 반영되도록
                  개선함.
                </span>
              </div>,
              <div className="leading-6 mt-4">
                <IssueLabel label="문제" />
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;로컬 개발 중 모바일 CSS가 통째로 빠지는 현상 :&nbsp;
                  </span>
                  모노레포 dev 서버에서 파일을 추가/수정하면 간헐적으로 모바일
                  뷰만 스타일이 전부 사라지고 하드 리로드로도 복구되지 않았음.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <IssueLabel label="해결" />
                <span>
                  &nbsp;로그를 추적해 Panda CSS watcher · PostCSS(px→vw 변환)
                  watcher · 복사 watcher 3개가 같은 파일을 트리거로 보고 있어,
                  vw 변환이 끝나기 전에 복사가 먼저 실행되면 cp가 실패하는 race
                  condition임을 규명함. 복사 watcher의 트리거를 변환 결과
                  파일로 분리하고, 백그라운드(&amp;)로 묶여 있던 복사 명령을
                  순차 실행(&amp;&amp;)으로 바꾸는 개선안을 문서화해 팀에
                  공유함.
                </span>
              </div>,
            ],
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
        title: "전시 스쿼드(운영)",
        date: "2024.10 - 2025.04",
        list: [
          {
            subTitle: "[프로젝트 개요]",
            contents: [
              "BX 프로젝트에 이어 코오롱몰 전시 영역 운영 및 UI/UX 부분 개편 프로젝트",
              "컨텐츠 중심의 UI에서 상품 중심의 UI로 개편 작업 진행",
            ],
          },
          {
            subTitle: "[주요 업무]",
            contents: [
              "모바일 홈 개편 : 메인 배너 크기를 줄여 아래 콘텐츠가 보이도록 개선하여 사용자 유입 유도 및 신규 배너 컴포넌트 개발",
              "모바일 브랜드관 전체 개편 : 자사 브랜드관 UI를 통일된 세일즈 패널 및 카테고리로 개편하고 입점 브랜드는 인스타그램형 UI 적용함. 이에 맞춰 CMS도 각 브랜드 유형에 맞게 구성 방식 및 입력 항목을 정비",
              "믹스패널 연동으로 체류 시간, 클릭률 등 사용자 행동 데이터 확인 가능",
            ],
          },
          {
            subTitle: "[성과]",
            contents: [
              "메인 콘텐츠 클릭률 증가 7.82% -> 11.96%",
              "메인 탭바를 바로 클릭해서 이탈하는 유저 감소 23.43% -> 17.97%",
              "브랜드관 상품 전환률 25% → 31%",
            ],
          },
          {
            subTitle: "이슈 해결하기",
            contents: [
              <div className="leading-6">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [문제] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;폰트 길이에 따른 사이즈 조정 :&nbsp;
                  </span>
                  모바일 헤더 내 브랜드명이 텍스트로 입력될 때, 텍스트가 타이틀
                  영역보다 길어지면 폰트 사이즈를 줄여달라는 요청이 있었음.
                  초기에는 렌더링 이후 타이틀 영역 너비를 측정해 폰트 사이즈를
                  조정했지만, 큰 폰트가 먼저 보였다가 깜빡이며 작아지는 문제가
                  발생함. 이후 폰트 적용 후 화면에 표시되도록 처리했으나,
                  렌더링이 지연되어 타이틀이 너무 늦게 나타나는 이슈가 발생함.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [해결] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  &nbsp;타이틀 영역에는 무조건 영문만 들어오는 구조였기 때문에,
                  알파벳별 너비를 사전에 맵에 기록해두는 방식을 사용함. 이후
                  해당 텍스트를 파라미터로 받아 예상 너비를 계산하고, 타이틀
                  영역보다 길 경우에는 true를 반환해 작은 폰트 사이즈를 바로
                  적용하도록 수정함. 이 방식으로 깜빡임 없이 처음부터 작아진
                  폰트가 적용된 상태로 화면에 노출되도록 해결함.
                </span>
                &nbsp;&nbsp;
                {/* <a
                  href="https://velog.io/@tldms0827/NextJS-dynamic-import-%EC%82%AC%EC%9A%A9%ED%95%B4%EB%B3%B4%EA%B8%B0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969696] border-b border-gray-600"
                >
                  이슈 해결 블로그 글 바로가기 (링크)
                </a> */}
              </div>,
            ],
          },
        ],
        images: [
          {
            src: "/images/brand.png",
            alt: "코오롱몰",
            width: 700,
            height: 350,
          },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js App Router",
          "Panda Css",
          "react-hook-form",
          "react-query",
          "story-book",
        ],
      },
      {
        title: "BX 프로젝트(코오롱몰 전체 리뉴얼)",
        date: "2024.01 - 2024.09",
        list: [
          {
            subTitle: "[프로젝트 개요]",
            contents: [
              <div className="leading-5 mt-1.5">
                <span>
                  Next.js 14 App Router 방식을 활용한 신규 프로젝트로 코오롱몰의
                  전체 디자인과 개발 리뉴얼 작업 진행.
                </span>
                &nbsp;&nbsp;
                <a
                  href="https://velog.io/@tldms0827/App-Router-with-Next.js-13"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969696] border-b border-gray-600 text-xs"
                >
                  블로그 글 바로가기 (링크)
                </a>
              </div>,
              <div className="leading-5 mt-1.5">
                <span>
                  CSR, SSR, RSC의 장단점을 분석해 상황별 최적의 렌더링 방식을
                  적용, 효율적이고 유연한 아키텍처 구현.
                </span>
                &nbsp;&nbsp;
                <a
                  href="https://velog.io/@tldms0827/Next.jsCSRSSRRSC-%EC%95%8C%EC%95%84%EB%B3%B4%EA%B8%B0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969696] border-b border-gray-600"
                >
                  블로그 글 바로가기 (링크)
                </a>
              </div>,
            ],
          },
          {
            subTitle: "[주요 업무]",
            contents: [
              "로그인, 아이디 찾기, 비밀번호 변경, 회원가입 등 사용자 인증 관련 프론트엔드 로직을 설계 및 구현.",
              "배송 조회 팝업을 웹, 모바일 웹, 앱을 포함한 다양한 브라우저 환경에서 동일한 UI와 기능을 제공할 수 있도록 크로스 브라우징 최적화.",
              "무한 스크롤 기능을 포함한 래플 진행 현황 페이지를 구현, 데이터 로드 및 탭 전환 등 다양한 기능을 고려한 작업 진행.",
              "유틸 함수에 대한 유닛 테스트 코드 추가 및 비회원 상품 구매 플로우에 대한 E2E 테스트 코드 작성 작업 및 가이드 작성.",
            ],
          },
          {
            subTitle: "[성과]",
            contents: [
              "CSR, SSR, RSC 적용을 통해 리뉴얼 전 대비 페이지 로딩 속도를 20% 개선.",
            ],
          },
          {
            subTitle: "이슈 해결하기",
            contents: [
              <div className="leading-6">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [문제] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;방대한 양의 개인정보 처리방침 :&nbsp;
                  </span>
                  개인정보 처리방침 약관 내용이 전부 하드코딩으로 된 파일이다
                  보니 개정된 날짜마다 파일 경로를 모두 생성해야하는 이슈가
                  있었음. <br />또 한번에 조회할 수 있는 약관은 선택한 날짜에
                  해당하는 약관 하나의 내용인데 그와 상관없이 많은 양의 텍스트를
                  한번에 로드하는 것이 효과적이지 못하다고 판단함.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [해결] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  &nbsp;선택된 날짜에 해당되는 디렉토리 내부에 컴포넌트가 화면에
                  노출될 수 있도록 Dynamic Routes를 활용하여 파일 경로를 지정함.
                  <br />
                  또한 Dynamic Import로 필요한 시점에 약관 파일을 불러올 수
                  있도록하고, 로딩시간동안 화면에 보여줄 UI도 추가로 작업함.
                </span>
                &nbsp;&nbsp;
                <a
                  href="https://velog.io/@tldms0827/NextJS-dynamic-import-%EC%82%AC%EC%9A%A9%ED%95%B4%EB%B3%B4%EA%B8%B0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969696] border-b border-gray-600"
                >
                  이슈 해결 블로그 글 바로가기 (링크)
                </a>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [문제] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;useContext와 Provider :&nbsp;
                  </span>
                  공통 배너 컴포넌트에 CMS에서 내려주는 투명 헤더 값을 기반으로
                  화면에 노출되는 헤더 스타일이 달라지도록 수정이 필요했음.
                  <br />
                  이를 위해 useContext로 전달받는 panel 값을 사용해 헤더
                  스타일을 변경하도록 구현함. 이 방식은 메인 페이지에서는
                  정상적으로 작동했지만, 서브 페이지에서는 context 에러가
                  발생함.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [해결] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  &nbsp;확인해보니 메인 페이지 layout은 해당 context의
                  provider로 감싸져 있지만 서브페이지는 감싸져 있지 않았고,
                  <br />
                  이로 인해 서브 페이지 내부에서 내려주는 panel값이 없어 context
                  에러가 발생했음. <br />
                  메인페이지와 서브페이지에서 공통으로 활용할 수 있는 provider를
                  추가하여 context 에러를 해결함.
                </span>
                &nbsp;&nbsp;
                <a
                  href="https://velog.io/@tldms0827/%EC%8B%A4%EB%AC%B4%EC%97%90%EC%84%9C-%EB%B0%9C%EA%B2%AC%ED%95%9C-useContext-%EA%B8%B0%EC%8A%B9%EC%A0%84%EA%B2%B0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#969696] border-b border-gray-600"
                >
                  이슈 해결 블로그 글 바로가기 (링크)
                </a>
              </div>,
            ],
          },
        ],
        images: [
          {
            src: "/images/kolonmall.png",
            alt: "코오롱몰",
            width: 700,
            height: 350,
          },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js App Router",
          "Panda Css",
          "react-hook-form",
          "react-query",
          "vitest",
          "playwright",
          "story-book",
        ],
      },
      {
        title: "코오롱몰 마이페이지 이관 작업",
        date: "2023.11 - 2023.12",
        list: [
          {
            subTitle: "[프로젝트 개요]",
            contents: [
              "기존 코드를 React + TypeScript로 마이그레이션하여 유지보수성을 개선",
            ],
          },
          {
            subTitle: "[주요 업무]",
            contents: [
              "zustand를 활용해 다양한 페이지에서 공통으로 사용되는 상태를 효율적으로 관리할 수 있는 상태 관리 로직을 설계하고 구현",
              "마이페이지 내에서 배송지 목록의 수정, 추가, 삭제를 처리할 수 있는 팝업 컴포넌트 개발 및 주문 이후 배송 전 배송지 변경 기능 구현.",
            ],
          },
          {
            subTitle: "[성과]",
            contents: [
              "기존 HBS(Java) 기반 시스템을 React + TypeScript로 마이그레이션하여 유지보수 시간을 50% 단축",
            ],
          },
          {
            subTitle: "이슈 해결하기",
            contents: [
              <div className="leading-6">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [문제] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;대용량 동영상 파일 업로드 :&nbsp;
                  </span>
                  현업에게 전달받은 동영상 파일이 용량이 매우 커 업로드 시간 및
                  서버 비용에 대한 문제가 발생함. <br />
                  용량을 줄여서 전달할 수 있는지 문의 하였으나, 고화질 동영상을
                  사용해야 하는 상황이라 해결이 어려웠음.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [해결] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  &nbsp;동영상 파일을 서버에 업로드하는 대신, 유투브 채널에
                  업로드하여 iframe으로 불러오는 방식으로 변경하는 것이 어떤지
                  제안함. <br />
                  기존에 구현 해두었던 동영상 컴포넌트를, 유투브 영상을 팝업으로
                  띄울 수 있도록 수정하여 작업함. 이를 통해 고화질의 영상을
                  사용하며 서버 비용을 절감할 수 있었음.
                </span>
              </div>,
            ],
          },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js",
          "Styled-Components",
          "zustand",
        ],
      },
      {
        title: "버티컬 사이트(이커머스) 운영/구축 작업",
        date: "2023.07 - 2023.10",
        list: [
          {
            subTitle: "[프로젝트 개요]",
            contents: [
              "다양한 이커머스 사이트의 리뉴얼 및 신규 컴포넌트 개발 작업. 각 프로젝트의 디자인 리뉴얼과 기능 개선을 통해 사용자 경험을 향상시키고, CMS 관리 기능을 개선하여 운영 효율성을 극대화.",
            ],
          },
          {
            subTitle: "[주요 업무]",
            contents: [
              "24/7 series 신규 컴포넌트 개발 : Swiper를 커스텀하여 동영상 자동 재생 숏폼 컴포넌트 개발하고, CMS를 통해 컴포넌트를 유지보수 할 수 있는 기능 구현.",
              "바이시리즈 3.0버전 리뉴얼 작업 : 리뷰 영역의 Crema 라이브러리를 완전히 제거하고 자체 개발한 PIMS 리뷰 시스템을 적용",
              "더카트골프 사이트 3.0버전 리뉴얼 작업 : 상품 목록 컴포넌트, 사이드바, GNB 등 주요 인터페이스 리뉴얼 및 화면 설계서/CMS 사용자 매뉴얼 작성",
              "코오롱 스포츠 온라인 수선센터 : 온라인 수선센터 온보딩 페이지 및 메인 페이지 개발(50주년 로고 인트로 모션, 숏폼 컴포넌트, 리뷰 슬라이드 등)",
            ],
          },
          {
            subTitle: "[성과]",
            contents: [
              "더카트골프 3.0버전: 사용자 중심 인터페이스 리뉴얼로 직관적인 사용자 경험 제공, 효율적인 CMS 관리 기능 추가.",
              "코오롱 스포츠 수선센터: 시각적으로 돋보이는 UI 구현으로 브랜드 아이덴티티 강화.",
              <a
                href="https://www.kolonsport.com/Rebirth"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#969696] border-b border-gray-600"
              >
                코오롱스포츠 온라인 수선센터 메인 바로가기 (링크)
              </a>,
              <a
                href="https://www.kolonsport.com/Repair/Intro"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#969696] border-b border-gray-600"
              >
                코오롱스포츠 온라인 수선센터 인트로 메인 바로가기 (링크)
              </a>,
            ],
          },

          {
            subTitle: "이슈 해결하기",
            contents: [
              <div className="leading-6">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [문제] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;대용량 동영상 파일 업로드 :&nbsp;
                  </span>
                  현업에게 전달받은 동영상 파일이 용량이 매우 커 업로드 시간 및
                  서버 비용에 대한 문제가 발생함. <br />
                  용량을 줄여서 전달할 수 있는지 문의 하였으나, 고화질 동영상을
                  사용해야 하는 상황이라 해결이 어려웠음.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [해결] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  &nbsp;동영상 파일을 서버에 업로드하는 대신, 유투브 채널에
                  업로드하여 iframe으로 불러오는 방식으로 변경하는 것이 어떤지
                  제안함. <br />
                  기존에 구현 해두었던 동영상 컴포넌트를, 유투브 영상을 팝업으로
                  띄울 수 있도록 수정하여 작업함. 이를 통해 고화질의 영상을
                  사용하며 서버 비용을 절감할 수 있었음.
                </span>
              </div>,
              <div className="leading-6">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [문제] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;숏폼 컴포넌트 슬라이드 이슈 :&nbsp;
                  </span>
                  Swiper를 커스텀하여 만든 숏폼 컴포넌트에서 슬라이드가 loop로
                  설정되어 있을 때, 다음 슬라이드가 화면에 제대로 노출되지 않는
                  이슈가 발생함.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [해결] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  &nbsp;loopedSlides 옵션을 활용하여 loop로 설정된 슬라이드 중
                  몇개를 미리 복제하여 무한 루프가 부드럽게 작동할 수 있도록
                  수정함.
                </span>
              </div>,
              <div className="leading-6">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [장애] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;엣지 케이스 테스트 :&nbsp;
                  </span>
                  한페이지에 아이템이 4개가 노출되는 슬라이드 컴포넌트 작업 후
                  개발자 테스트를 진행할 때, 상품을 5개 이상으로만 계속 추가하여
                  테스트를 진행함. <br />
                  이로 인해 페이지가 1개가 노출되는 화면의 테스트를 진행하지
                  못함. 배포 후 페이지가 1개일 때 null 처리 해둔 로직에서 에러가
                  발생함.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [해결] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  &nbsp;에러가 발생한 시간과 그때 추가된 컴포넌트들을 대조하여
                  에러의 원인인 컴포넌트를 파악함. 이슈가 발생한 컴포넌트를
                  운영서버에서 제거한 후, 스테이징 서버에서 해당 컴포넌트를
                  에러가 발생한 같은 환경으로 셋팅하고 디버깅하여 페이지가 1개
                  노출될 때 에러가 발생함을 확인함. 이를 통해 테스트를 여러번
                  진행하는 것보다 정확한 엣지케이스를 파악하여 진행하는 것이 더
                  중요하다는 것을 깨달음. 같은 실수를 반복하지 않기 위해 장애
                  회고를 작성하고 회사 내부에 공유하여, 개발자 테스트 진행시에
                  명확한 엣지케이스를 먼저 파악하고 리스트업하여 테스트 진행할
                  수 있도록함.
                </span>
              </div>,
            ],
          },
        ],
        images: [
          {
            src: "/images/vertical.png",
            alt: "버티컬 사이트",
            width: 670,
            height: 350,
          },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js",
          "Styled-Components",
          "story-book",
          "Framer-motion",
        ],
      },
      {
        title: "사내 자리예약 시스템 개발 해커톤",
        date: "2023.05",
        list: [
          {
            subTitle: "[프로젝트 개요]",
            contents: [
              "직원 증가로 인한 불편함을 해소하기 위해 자율좌석제 시스템에 직관적인 자리 예약 시스템을 개발하는 해커톤 프로젝트에 참여.",
            ],
          },
          {
            subTitle: "[주요 업무]",
            contents: [
              "게더타운을 컨셉으로 회사 도면을 시각화하여 직관적인 자리 예약, 회의실 예약, 안마의자 예약, 게시판 기능 등을 구현.",
              "사용자가 쉽게 접근하고 직관적으로 예약할 수 있는 UI/UX 설계.",
            ],
          },
          {
            subTitle: "[성과]",
            contents: [
              "전체 7개 팀 중 2위를 기록하며 인기상 1위를 수상, 창의성과 실용성을 동시에 인정받음.",
              <a
                href="https://yozm.wishket.com/magazine/detail/2490/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#969696] border-b border-gray-600"
              >
                퍼플아이오 해커톤 칼럼 바로가기 (링크)
              </a>,
            ],
          },
        ],
        images: [
          {
            src: "/images/purple-place-1.png",
            alt: "purple place",
            width: 620,
            height: 350,
          },
        ],
        skills: ["React", "TypeScript", "Next.js", "Styled-Components"],
      },
      {
        title: "스웨덴 전기바이크 브랜드 Cake",
        date: "2023.02 - 2023.04",
        list: [
          {
            subTitle: "[프로젝트 개요]",
            contents: [
              "국내 첫 도입을 위한 웹사이트 구축 프로젝트로, 전기바이크 시승 예약 시스템을 개발하여 사용자들이 쉽게 예약할 수 있도록 구현.",
            ],
          },
          {
            subTitle: "[주요 업무]",
            contents: [
              "메인 페이지의 패럴렉스 모션, 바이크 슬라이드 모션 등 화려한 인터렉션 작업 진행.",
              "전기바이크 시승 예약 시스템 개발, 직관적이고 편리한 예약 기능을 제공하여 사용자 만족도를 높임.",
            ],
          },
          {
            subTitle: "이슈 해결하기",
            contents: [
              <div className="leading-6">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [문제] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  <span className="font-semibold pl-1">
                    &nbsp;Swiper 커스텀 컴포넌트 :&nbsp;
                  </span>
                  요청받은 슬라이드 컴포넌트 디자인에 2가지의 페이지네이션이
                  필요했음. 페이지네이션을 커스텀하여 화면에 노출시키고 나니,
                  <br />
                  loop 옵션이 적용되었을 때 activeIndex 값을 정확하게 인지하지
                  못하는 이슈가 발생.
                </span>
              </div>,
              <div className="leading-6 mt-1.5">
                <span className="relative inline flex-shrink-0 flex-grow-0 basis-auto w-auto">
                  <span className="z-10 relative font-semibold"> [해결] </span>
                  <span
                    className={`absolute bottom-0 left-0 h-full bg-[#baffda] w-full`}
                  />
                </span>
                <span>
                  &nbsp;Swiper 공식 문서를 확인하니 loop일때 사용가능한
                  realIndex 옵션을 확인함. activeIndex를 realIndex로 변경하여
                  해결함.
                </span>
              </div>,
            ],
          },
        ],
        skills: [
          "React",
          "TypeScript",
          "Next.js",
          "Styled-Components",
          "Framer-motion",
        ],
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
        list: [
          {
            contents: [
              "현대카드 메인 컴포넌트 유지/보수 작업 진행(메인 배너, gnb, 카드목록, 사이드바 등)",
              "CMS를 활용하여 신규/종료 이벤트의 추가/수정/삭제 작업 진행",
              "앱 퍼블리싱 담당으로 디바이스별 크로스브라우징 작업 진행",
            ],
          },
        ],
        skills: ["HTML", "SCSS", "jQuery"],
      },
      {
        title: "비씨카드 ARS 모바일웹 구축",
        date: "2021.09 - 2021.12",
        list: [
          {
            contents: [
              "고객센터 연결 시 접속가능한 '보이는 ARS' 모바일웹 구축 작업",
              "모바일 뷰포트 사이즈에 맞춘 반응형 설계 및 개발",
              "웹 접근성을 고려한 시맨틱 마크업으로 사용자 친화적인 페이지 구현.",
            ],
          },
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
        title: "자사 웹/모바일 퍼블리싱",
        date: "2021.02 - 2021.08",
        list: [
          {
            contents: [
              "자사 프로젝트 소개 사이트 퍼블리싱 작업 진행, 사용자가 직관적으로 정보를 확인할 수 있도록 디자인 및 레이아웃 구현.",
              "자사 신규 앱 디자인/퍼블리싱 작업 진행, 사용자 중심의 인터페이스와 기능 구현.",
            ],
          },
        ],
        images: [
          {
            src: "/images/ns-system.png",
            alt: "앤스시스템",
            width: 850,
            height: 250,
          },
        ],
        skills: ["HTML", "CSS", "jQuery"],
      },
      {
        title: "쇼핑몰 웹사이트 운영",
        date: "2021.02 - 2021.08",
        list: [
          {
            contents: ["쇼핑몰 웹사이트 운영을 위한 다양한 퍼블리싱 작업 진행"],
          },
        ],
        skills: ["HTML", "CSS", "jQuery", "카페24", "Bootstrap"],
      },
      {
        title: "웹디자인 작업",
        date: "2021.02 - 2021.08",
        list: [
          {
            contents: [
              "자사 웹사이트 및 모바일 디자인, 로고 디자인, 배너 디자인 등 브랜드 비주얼을 강화하기 위한 다양한 디자인 작업 진행.",
            ],
          },
        ],
        skills: ["PhotoShop", "Illustrator", "Adobe XD"],
      },
    ],
  },
];
