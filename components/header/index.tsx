import Link from "next/link";
import { DEFAULT_SERVER_PATH } from "@/constants/server";
import HeaderNavigation from "./navigation";
import LoginButton from "./login-button/index";

const Header = () => {
  return (
    <header className="border-b border-wh-line bg-wh-card">
      <div className="mx-auto flex h-15 max-w-7xl items-center gap-7 px-4.5 md:h-17 md:px-7">
        <Link
          href={DEFAULT_SERVER_PATH}
          className="text-[22px] font-extrabold tracking-tight"
        >
          웨얼황
        </Link>

        <HeaderNavigation />
        <LoginButton />
      </div>
    </header>
  );
};

export default Header;
