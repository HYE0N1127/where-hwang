import type { Metadata } from "next";
import PageHeading from "@/components/page-heading";

export const metadata: Metadata = {
  title: "내 정보",
};

const MePage = () => {
  return (
    <PageHeading
      title="내 정보"
      description="대표 캐릭터와 내 제보를 보는 화면을 준비하고 있어요."
    />
  );
};

export default MePage;
