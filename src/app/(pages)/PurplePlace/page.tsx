import { notFound } from "next/navigation";
import PurplePlacePage from "./page-content";

// 미공개 (2026-12-22): 메뉴에서 숨기고 직접 접근은 404. 공개하려면 HIDDEN=false 로 바꾸고 메뉴 주석 해제
const HIDDEN = true;

export default function Page() {
  if (HIDDEN) notFound();
  return <PurplePlacePage />;
}
