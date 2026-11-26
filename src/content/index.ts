import { guides } from "./guides";
import { legalPages } from "./legal";
import { tools } from "./tools";
import type { ContentDocument, ContentStatus, LegalDocument } from "./types";
import { useCases } from "./use-cases";

export * from "./features";
export * from "./guides";
export * from "./legal";
export * from "./tools";
export * from "./types";
export * from "./use-cases";

export function isPublished(status: ContentStatus) {
  return status === "published";
}

export function getPublished<T extends ContentDocument>(items: T[]) {
  return items.filter((item) => isPublished(item.status));
}

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

export function getToolBySlug(slug: string) {
  return tools.find((tool) => tool.slug === slug);
}

export function getUseCaseBySlug(slug: string) {
  return useCases.find((useCase) => useCase.slug === slug);
}

export function getLegalBySlug(slug: LegalDocument["slug"]) {
  return legalPages.find((page) => page.slug === slug);
}

export function getAllContentPaths() {
  return {
    guides: guides.map((item) => item.slug),
    tools: tools.map((item) => item.slug),
    useCases: useCases.map((item) => item.slug),
  };
}

export function getSitemapEntries() {
  const staticRoutes = ["", "/features", "/guides"].map((path) => ({
    url: path,
    lastModified: new Date("2026-03-25"),
  }));

  const contentRoutes = [
    ...getPublished(guides).map((item) => ({
      url: `/guides/${item.slug}`,
      lastModified: new Date(item.updatedAt),
    })),
    ...getPublished(tools).map((item) => ({
      url: `/tools/${item.slug}`,
      lastModified: new Date(item.updatedAt),
    })),
    ...getPublished(useCases).map((item) => ({
      url: `/use-cases/${item.slug}`,
      lastModified: new Date(item.updatedAt),
    })),
  ];

  // Legal pages remain draft and are intentionally omitted from the sitemap.
  return [...staticRoutes, ...contentRoutes];
}
