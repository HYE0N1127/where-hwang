"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/stores/theme";

// store의 theme을 <html class="dark">에 반영합니다. 화면에는 아무것도 그리지 않습니다.
const ThemeSync = () => {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const apply = () => {
      const isDark =
        theme === "dark" || (theme === "system" && mediaQuery.matches);
      document.documentElement.classList.toggle("dark", isDark);
    };

    apply();
    mediaQuery.addEventListener("change", apply);

    return () => mediaQuery.removeEventListener("change", apply);
  }, [theme]);

  return null;
};

export default ThemeSync;
