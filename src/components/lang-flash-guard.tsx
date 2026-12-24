"use client";

// 프리렌더된 HTML 은 한국어라서 ?lang=en 으로 열면 한국어가 잠깐 보였다가 바뀐다.
// 첫 페인트 전에 실행해 영어로 바뀔 때까지 화면을 숨긴다 (globals.css 의 data-lang-pending).
// 스크립트 로딩이 실패해도 빈 화면으로 남지 않도록 3초 뒤에는 무조건 보여준다.
const SCRIPT = `if(new URLSearchParams(location.search).get("lang")==="en"){var d=document.documentElement;d.lang="en";d.dataset.langPending="";setTimeout(function(){delete d.dataset.langPending},3000)}`;

const LangFlashGuard = () => (
  <script
    // 클라이언트에서 <script> 를 렌더링할 때 나는 React 경고를 피한다 (Next 문서 권장 방식)
    type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
    suppressHydrationWarning
    dangerouslySetInnerHTML={{ __html: SCRIPT }}
  />
);

export default LangFlashGuard;
