"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
  createContext,
  ReactNode,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";

export type Lang = "ko" | "en";

type LangContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  /** 현재 언어에 맞는 값을 고른다 */
  t: <T>(ko: T, en: T) => T;
  /** 내부 링크에 현재 언어(?lang=en)를 유지해서 붙인다 */
  withLang: (path: string) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

// useSearchParams 는 가장 가까운 Suspense 까지 정적 렌더링에서 제외시킨다.
// 이 작은 컴포넌트에만 가둬서 페이지 본문은 한국어로 프리렌더된 HTML 을 유지한다.
const LangSync = ({ onChange }: { onChange: (lang: Lang) => void }) => {
  const lang: Lang = useSearchParams().get("lang") === "en" ? "en" : "ko";

  useEffect(() => {
    onChange(lang);
    document.documentElement.lang = lang;
  }, [lang, onChange]);

  return null;
};

const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>("ko");
  const pathname = usePathname();

  // 영어 화면이 DOM 에 반영된 뒤, LangFlashGuard 가 숨겨 둔 화면을 그리기 직전에 보여준다
  useLayoutEffect(() => {
    if (lang === "en") delete document.documentElement.dataset.langPending;
  }, [lang]);

  // Next 라우터는 history.replaceState 를 useSearchParams 와 동기화한다 → 서버 왕복 없이 즉시 전환
  const setLang = useCallback(
    (next: Lang) => {
      const params = new URLSearchParams(window.location.search);
      if (next === "en") params.set("lang", "en");
      else params.delete("lang");
      const query = params.toString();
      window.history.replaceState(
        null,
        "",
        query ? `${pathname}?${query}` : pathname,
      );
    },
    [pathname],
  );

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (ko, en) => (lang === "en" ? en : ko),
      withLang: (path) => (lang === "en" ? `${path}?lang=en` : path),
    }),
    [lang, setLang],
  );

  return (
    <LangContext.Provider value={value}>
      <Suspense fallback={null}>
        <LangSync onChange={setLangState} />
      </Suspense>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
};

export default LangProvider;
