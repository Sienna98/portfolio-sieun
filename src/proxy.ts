import { NextResponse, type NextRequest } from "next/server";

// 미공개 페이지 (2026-12-22): 존재하지 않는 경로로 rewrite 해서 실제 404 응답을 돌려준다.
// 공개하려면 아래 목록에서 빼고, 해당 page.tsx 의 HIDDEN 과 메뉴 주석도 함께 되돌린다.
const HIDDEN_PATHS = ["/PurplePlace", "/Jamongda"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (HIDDEN_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.rewrite(new URL("/__hidden", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/PurplePlace/:path*", "/Jamongda/:path*"],
};
