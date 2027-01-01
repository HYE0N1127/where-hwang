import { createBrowserClient } from "@supabase/ssr";

// 브라우저에서 쓴다. 여러 번 불러도 같은 client를 돌려준다.
export const createClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
