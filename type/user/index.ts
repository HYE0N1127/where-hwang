export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export type User = {
  id: string;
  name: string;
  avatarUrl: string | null;
};
