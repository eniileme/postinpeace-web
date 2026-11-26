import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { getLegalBySlug } from "@/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { ContentPage, ContentSections } from "@/templates/content-page";

const page = getLegalBySlug("privacy");

export const metadata: Metadata = page
  ? buildMetadata({
      title: page.title,
      description: page.description,
      path: "/privacy",
      status: page.status,
    })
  : {};

export default function PrivacyPage() {
  if (!page) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <ContentPage
        title={page.title}
        description={page.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy" },
        ]}
        notice={page.notice}
      >
        <ContentSections sections={page.sections} />
        <p className="text-sm text-muted">
          Last updated: {page.updatedAt} · Status: draft under review
        </p>
      </ContentPage>
    </>
  );
}
