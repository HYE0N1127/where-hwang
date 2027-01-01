import { redirect } from "next/navigation";
import { DEFAULT_SERVER_PATH } from "@/constants/server";

const HomePage = () => {
  redirect(DEFAULT_SERVER_PATH);
};

export default HomePage;
