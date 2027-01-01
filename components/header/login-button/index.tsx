"use client";

import DiscordIcon from "@/components/icon/discord";
import { useUserStore } from "@/stores/user/index";
import { createClient } from "@/utils/supabase/client";
import UserMenu from "./user-menu/index";

const LoginButton = () => {
  const user = useUserStore((state) => state.user);
  const authStatus = useUserStore((state) => state.authStatus);

  const handleLogin = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "discord",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${window.location.pathname}`,
      },
    });
  };

  return (
    <div className="ml-auto flex h-11 items-center">
      {authStatus === "loading" && (
        <div
          aria-hidden="true"
          className="h-5 w-18 animate-pulse rounded-full bg-wh-soft"
        />
      )}

      {authStatus === "unauthenticated" && (
        <button
          type="button"
          onClick={handleLogin}
          className="-mr-3 flex h-full items-center gap-2 rounded-full px-3 font-semibold hover:bg-wh-soft"
        >
          <DiscordIcon className="size-4" />
          로그인
        </button>
      )}

      {user != null && <UserMenu name={user.name} />}
    </div>
  );
};

export default LoginButton;
