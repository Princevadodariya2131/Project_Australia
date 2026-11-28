import type { Metadata } from "next";
import { siteConfig } from "./config";

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/hero.jpg",
  imageAlt = "AURELIA's infinity pool at golden hour",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const socialTitle = `${title} | AURELIA`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.fullName,
      title: socialTitle,
      description,
      images: [{ url: image, width: 1392, height: 752, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}
