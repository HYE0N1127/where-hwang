import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeading from "@/components/page-heading";
import { SERVERS } from "@/constants/server";
import { findServer } from "@/utils/server";

type Props = {
  params: Promise<{ server: string }>;
};

// 목록에 없는 서버 주소는 404로 보냅니다.
export const dynamicParams = false;

export const generateStaticParams = () => {
  return SERVERS.map(({ id }) => ({ server: id }));
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { server: serverId } = await params;

  return { title: findServer(serverId)?.name };
};

const MapPage = async ({ params }: Props) => {
  const { server: serverId } = await params;
  const server = findServer(serverId);

  if (server == null) {
    notFound();
  }

  return (
    <PageHeading
      title={`${server.name} 지도`}
      description="황금어장 지도를 준비하고 있어요."
    />
  );
};

export default MapPage;
