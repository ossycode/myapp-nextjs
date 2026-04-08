import { appConfig } from "@/config/app.config";
import type { Metadata } from "next";

export function buildRootMetadata(): Metadata {
  const { branding, seo } = appConfig;

  const title = branding.appName;
  const description = branding.appDescription;

  return {
    metadataBase: new URL(seo.siteUrl),

    title: {
      default: title,
      template: `%s | ${branding.appName}`,
    },

    description,
    applicationName: branding.appName,
    keywords: [...seo.keywords],
    creator: seo.creator,

    openGraph: {
      type: "website",
      locale: seo.locale,
      url: seo.siteUrl,
      siteName: branding.appName,
      title,
      description,
      images: [
        {
          url: seo.defaultOgImage,
          width: 1200,
          height: 630,
          alt: branding.appName,
        },
      ],
    },

    twitter: {
      card: seo.twitterCard,
      title,
      description,
      images: [seo.defaultOgImage],
    },

    robots: {
      index: true,
      follow: true,
    },

    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
  };
}

type BuildMetadataInput = {
  title?: string;
  description?: string;
  noIndex?: boolean;
  image?: string;
};

export function buildMetadata({
  title,
  description,
  noIndex = false,
  image,
}: BuildMetadataInput = {}): Metadata {
  const { branding, seo } = appConfig;

  const resolvedTitle = title
    ? `${title} | ${branding.appName}`
    : branding.appName;

  const resolvedDescription = description ?? branding.appDescription;

  const resolvedImage = image ?? seo.defaultOgImage;

  return {
    title: resolvedTitle,
    description: resolvedDescription,

    robots: noIndex ? { index: false, follow: false } : undefined,

    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      images: [
        {
          url: resolvedImage,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
    },

    twitter: {
      card: seo.twitterCard,
      title: resolvedTitle,
      description: resolvedDescription,
      images: [resolvedImage],
    },
  };
}
