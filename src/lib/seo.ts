import type { Metadata } from "next";

export const SITE_URL = "https://www.vgmedia.cz";
export const SITE_NAME = "VG Media";

const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Tým VG Media při práci na kampani",
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article";
};

// Next.js metadata se mezi layoutem a stránkou slučuje mělce: když stránka nastaví
// openGraph, přepíše celý objekt z layoutu. Proto každá stránka skládá kompletní
// metadata (canonical + Open Graph + Twitter) přes tenhle helper.
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "cs_CZ",
      type,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
