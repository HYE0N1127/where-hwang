import { SERVERS } from "@/constants/server";
import { Server } from "@/type/server";

export const findServer = (id: string): Server | undefined => {
  return SERVERS.find((server) => server.id === id);
};
