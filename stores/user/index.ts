import { AuthStatus, User } from "@/type/user/index";
import { create } from "zustand";

type UserStore = {
  authStatus: AuthStatus;
  user: User | null;
  setUser: (user: User | null) => void;
};

export const useUserStore = create<UserStore>()((set) => ({
  authStatus: "loading",
  user: null,
  setUser: (user) => {
    if (user == null) {
      set({ user, authStatus: "unauthenticated" });
    } else {
      set({ user, authStatus: "authenticated" });
    }
  },
}));
