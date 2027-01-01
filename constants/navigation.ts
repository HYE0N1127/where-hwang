import { Bell, Map } from "lucide-react";
import { DEFAULT_SERVER_PATH } from "./server";

const ALERTS_PATH = "/alerts";

// PC 상단 메뉴와 휴대폰 하단 메뉴가 함께 씁니다.
export const NAVIGATION_ITEMS = [
  {
    href: DEFAULT_SERVER_PATH,
    label: "지도",
    icon: Map,
    // 알림과 내 정보를 뺀 나머지 주소는 모두 서버별 지도입니다.
    isActive: (path: string) => path !== ALERTS_PATH,
  },
  {
    href: ALERTS_PATH,
    label: "알림",
    icon: Bell,
    isActive: (path: string) => path === ALERTS_PATH,
  },
];
