import { createClient } from "@/utils/supabase/server";
import { NextResponse } from "next/server";

/**
 * 디스코드 로그인을 마친 유저가 돌아오는 주소입니다.
 *
 * 주소에 담긴 code를 세션으로 바꿔 쿠키에 저장하고, 로그인 전에 보던 페이지로 전송합니다.
 * code가 없거나 세션으로 바꾸지 못하면 내 정보 페이지로 전송합니다.
 *
 * @param request 돌아온 요청. 주소에 code와 next(보던 페이지)가 들어 있습니다.
 * @returns 성공하면 next로, 실패하면 /me?error=login으로 보내는 응답
 */
export const GET = async (request: Request) => {
  // origin은 "http://localhost:3000"처럼 주소의 앞부분입니다.
  const { searchParams, origin } = new URL(request.url);

  const code = searchParams.get("code");
  let next = searchParams.get("next") ?? "/";

  if (!next.startsWith("/")) {
    next = "/";
  }

  if (code) {
    const supabase = await createClient();
    // code를 세션으로 바꿉니다. 쿠키 저장까지 여기서 끝납니다.
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error == null) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/me?error=login`);
};
