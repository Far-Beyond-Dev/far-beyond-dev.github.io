import { pageMetadata } from "@/lib/seo";
import Home from "./home";

export const metadata = pageMetadata(
  "/",
  "Horizon: open-source multiplayer game server",
  "Horizon is an open-source multiplayer game server written in Rust. Apache 2.0, game rules as plugins, runs on Linux, macOS and Windows.",
);

export default function Page() {
  return <Home />;
}
