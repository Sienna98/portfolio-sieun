"use client";

import Link from "next/link";
import { useLang } from "./lang-provider";
import { usePathname } from "next/navigation";

// 읽는 순서대로 — 사이드바 순서와 동일
const ORDER = [
  { href: "/AboutMe", label: "About me" },
  { href: "/Experience", label: "Experience" },
  { href: "/KopWorkflow", label: "KOP Workflow" },
  { href: "/EverAfterFilms", label: "EverAfter Films" },
];

const PageNav = ({ className = "" }: { className?: string }) => {
  const pathname = usePathname();
  const { t, withLang } = useLang();
  const idx = ORDER.findIndex((o) => o.href === pathname);
  if (idx < 0) return null;
  const prev = ORDER[idx - 1];
  const next = ORDER[idx + 1];

  return (
    <nav
      aria-label={t("페이지 이동", "Page navigation")}
      className={`w-full flex justify-between items-center gap-4 text-sm pt-6 pb-20 md:pb-0 border-t border-gray-100 ${className}`}
    >
      {prev ? (
        <Link
          href={withLang(prev.href)}
          className="text-[#969696] hover:text-[#2f9a62] transition"
        >
          ← {prev.label}
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={withLang(next.href)}
          className="font-semibold text-[#2f9a62] hover:opacity-70 transition"
        >
          {next.label} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
};

export default PageNav;
