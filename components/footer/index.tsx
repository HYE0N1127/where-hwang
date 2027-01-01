import ThemeSwitcher from "./theme-switcher/index";

const Footer = () => {
  return (
    <footer className="border-t border-wh-line bg-wh-card">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-4.5 py-6 text-sm text-wh-muted md:flex-row md:items-center md:justify-between md:px-7">
        <div className="space-y-1">
          <div className="flex items-center gap-3 pt-2">
            <span>© 2027 · HYE0N1127 · All right reserved</span>
            {/* /privacy 페이지를 만들면 여기에 개인정보처리방침 링크를 넣습니다. */}
            <a
              href="mailto:dev.hyeonbin@gmail.com"
              className="underline-offset-4 hover:text-wh-ink hover:underline"
            >
              문의
            </a>
          </div>
        </div>

        <ThemeSwitcher />
      </div>
    </footer>
  );
};

export default Footer;
