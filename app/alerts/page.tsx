import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "알림",
};

const AlertsPage = () => {
  return (
    <PageHeading
      title="알림"
      description="원하는 해역의 알림을 고르는 화면을 준비하고 있어요."
    />
  );
};

export default AlertsPage;
