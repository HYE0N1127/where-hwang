import Link from "next/link";
import PageHeading from "@/components/page-heading";
import { DEFAULT_SERVER_PATH } from "@/constants/server";

const NotFound = () => {
  return (
    <>
      <PageHeading
        title="페이지를 찾을 수 없어요"
        description="주소가 맞는지 확인해 주세요."
      />
      <Link
        href={DEFAULT_SERVER_PATH}
        className="mt-5 inline-flex min-h-12 items-center rounded-[14px] bg-wh-primary px-5 font-semibold text-wh-on-primary hover:bg-wh-primary-hover"
      >
        지도로 가기
      </Link>
    </>
  );
};

export default NotFound;
