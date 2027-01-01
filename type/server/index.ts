import { SERVERS } from "@/constants/server";

export type Server = (typeof SERVERS)[number];
export type ServerId = Server["id"];
