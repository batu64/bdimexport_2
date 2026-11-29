import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MetalPageTemplate from "@/lib/ui/metal/MetalPageTemplate";
import { defaultOpenGraph, SITE_URL } from "@/lib/seo/schema";
import { getPageMediaBundle } from "./media";
import {
  getAllLocaleMetalPages,
  getMetalAlternates,
  getMetalPage,
  getMetalSpokeParams,
  getMetalSwitchers,
  getMetalUi,
} from "./registry";
import type { MetalLocale, MetalTrack } from "./types";

export function makeMetalMetadata(locale: MetalLocale, track: MetalTrack, slug = ""): Metadata {
  const page = getMetalPage(locale, track, slug);
  if (!page) return {};
  const mediaBundle = getPageMediaBundle(page);
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: getMetalAlternates(page.key, page.fullPath),
    ...defaultOpenGraph({
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${SITE_URL}${page.fullPath}`,
      locale: page.ogLocale,
      image: `${SITE_URL}${mediaBundle.heroImage.src}`,
    }),
  };
}

export function renderMetalRoute(locale: MetalLocale, track: MetalTrack, slug = "") {
  const page = getMetalPage(locale, track, slug);
  const ui = getMetalUi(locale);
  if (!page || !ui) notFound();
  const siblings = getAllLocaleMetalPages(locale);
  const crossSwitchers = getMetalSwitchers(page.key, locale);
  return <MetalPageTemplate page={page} ui={ui} siblings={siblings} crossSwitchers={crossSwitchers} />;
}

export { getMetalSpokeParams };
