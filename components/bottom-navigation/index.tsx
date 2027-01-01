"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_ITEMS } from "@/constants/navigation";

const BottomNavigation = () => {
  const path = usePathname();

  return (
    <nav
      aria-label="아래 메뉴"
      className="sticky bottom-0 flex border-t border-wh-line bg-wh-card px-2.5 pt-1.5 pb-[max(8px,env(safe-area-inset-bottom))] md:hidden"
    >
      {NAVIGATION_ITEMS.map(({ href, label, icon: Icon, isActive }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive(path) ? "page" : undefined}
          className="flex h-13.5 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-xs font-semibold text-wh-muted aria-[current=page]:text-wh-primary"
        >
          <Icon className="size-6" />
          {label}
        </Link>
      ))}
    </nav>
  );
};

export default BottomNavigation;
