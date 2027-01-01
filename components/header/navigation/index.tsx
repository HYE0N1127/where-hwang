"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_ITEMS } from "@/constants/navigation";

const HeaderNavigation = () => {
  const path = usePathname();

  return (
    <nav aria-label="페이지" className="hidden gap-1 md:flex">
      {NAVIGATION_ITEMS.map(({ href, label, isActive }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive(path) ? "page" : undefined}
          className="flex h-11 items-center rounded-xl px-3.5 font-semibold text-wh-muted hover:bg-wh-soft aria-[current=page]:text-wh-ink"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
};

export default HeaderNavigation;
