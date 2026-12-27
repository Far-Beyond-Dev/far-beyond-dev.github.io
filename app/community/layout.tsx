import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/community",
  "Horizon community: source code and contributors",
  "Join the people building Horizon, the open-source multiplayer game server: source code, contributors, documentation and community projects.",
);

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
