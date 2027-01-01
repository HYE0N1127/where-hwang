"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/stores/theme";

const THEMES = [
  { value: "light", icon: Sun, label: "화이트 모드" },
  { value: "system", icon: Monitor, label: "기기 설정 따르기" },
  { value: "dark", icon: Moon, label: "다크 모드" },
] as const;

export const ThemeSwitcher = () => {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <div
      role="group"
      aria-label="테마 선택"
      className="flex shrink-0 items-center gap-0.5 rounded-full bg-wh-soft p-1"
    >
      {THEMES.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          aria-label={label}
          aria-pressed={theme === value}
          title={label}
          className="grid size-8 place-items-center rounded-full text-wh-muted hover:text-wh-ink aria-pressed:bg-wh-card aria-pressed:text-wh-ink aria-pressed:shadow-sm"
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitcher;
