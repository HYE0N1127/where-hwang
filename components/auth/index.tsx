"use client";

import { useUserStore } from "@/stores/user/index";
import { createClient } from "@/utils/supabase/client";
import { useEffect } from "react";

/**
 * Supabase의 로그인 상태를 useUserStore에 반영합니다. 화면에는 아무것도 그리지 않습니다.
 *
 * 페이지가 열리면 로그인하지 않았어도 한 번 불리고, 이때 authStatus의 "loading"이 끝납니다.
 * 그 뒤로는 로그인하거나 로그아웃할 때마다 불립니다.
 */
const AuthSync = () => {
  const setUser = useUserStore((state) => state.setUser);

  useEffect(() => {
    const supabase = createClient();

    // 로그인 상태를 구독합니다. 이 함수 안에서 다른 supabase 함수를 await하면 멈출 수 있습니다.
    const { data } = supabase.auth.onAuthStateChange((_, session) => {
      // 1. 로그인한 경우
      if (session != null) {
        setUser({
          // 디스코드에서 받아온 값을 클라이언트에서 사용하는 User 값과 동일하게 Mapping합니다.
          id: session.user.id,
          name: session.user.user_metadata.full_name,
          avatarUrl: session.user.user_metadata.avatar_url,
        });
      } else {
        // 2. 로그인하지 않았거나 로그아웃한 경우
        setUser(null);
      }
    });

    return () => {
      data.subscription.unsubscribe();
    };
  }, [setUser]);

  return null;
};

export default AuthSync;
