"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, LogOut, User } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

type UserMenuProps = {
  name: string;
};

const ITEM_CLASS =
  "flex h-11 w-full items-center gap-2.5 rounded-xl px-3 font-medium hover:bg-wh-soft";

const UserMenu = ({ name }: UserMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
  };

  return (
    <div ref={menuRef} className="relative h-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="group flex h-full items-center gap-1.5 rounded-full bg-wh-soft pr-3 pl-4 font-semibold hover:bg-wh-soft-hover"
      >
        <span className="max-w-40 truncate">{name}</span>
        <ChevronDown className="size-4 text-wh-muted transition-transform group-aria-expanded:rotate-180" />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 z-30 mt-2 w-44 rounded-2xl border border-wh-line bg-wh-card p-1.5 shadow-lg">
          <Link
            href="/me"
            onClick={() => setIsOpen(false)}
            className={ITEM_CLASS}
          >
            <User className="size-4.5 text-wh-muted" />내 정보
          </Link>
          <button type="button" onClick={handleLogout} className={ITEM_CLASS}>
            <LogOut className="size-4.5 text-red-500" />
            <span className=" text-red-500">로그아웃</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
