"use client";

import { useLang } from "./lang-provider";

// 누르면 바뀔 언어를 표시한다 (한국어 화면 → EN, 영어 화면 → KO)
const LangSwitch = () => {
  const { lang, setLang } = useLang();
  const next = lang === "ko" ? "en" : "ko";

  return (
    <button
      type="button"
      lang={next}
      aria-label={next === "en" ? "Switch to English" : "한국어로 전환"}
      onClick={() => setLang(next)}
      className="flex justify-center items-center w-11 h-11 bg-white rounded-full shadow text-sm font-semibold text-[#2f9a62]"
    >
      <span className="hover:opacity-60 transition">{next.toUpperCase()}</span>
    </button>
  );
};

export default LangSwitch;
