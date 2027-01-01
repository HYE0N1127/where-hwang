import { create } from "zustand";
import { persist } from "zustand/middleware";
import { THEME_STORAGE_KEY } from "@/constants/key";
import { Theme } from "@/type/theme";

type ThemeStore = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

// persist가 theme을 localStorage에 저장하고, 다시 들어왔을 때 꺼내 옵니다.
export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "system",
      setTheme: (theme) => set({ theme }),
    }),
    { name: THEME_STORAGE_KEY },
  ),
);
