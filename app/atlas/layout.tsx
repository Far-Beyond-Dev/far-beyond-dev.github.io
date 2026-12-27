import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/atlas",
  "Horizon Atlas: connection orchestrator for Horizon",
  "Atlas, in early development, manages Horizon game server instances and routes players to them across your game world.",
);

export default function AtlasLayout({ children }: { children: React.ReactNode }) {
  return children;
}
