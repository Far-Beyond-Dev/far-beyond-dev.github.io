import type { Metadata } from "next";

export const SITE_URL = "https://horizon.farbeyond.dev";

const shareImage = {
  url: "/horizon-share.png",
  width: 2000,
  height: 1500,
  alt: "Horizon game server logo",
};

// Each page passes its own full set: Next replaces openGraph and twitter, it does not merge them.
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Horizon", url: path, title, description, images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}
