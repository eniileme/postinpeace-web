import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { getLegalBySlug } from "@/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { ContentPage, ContentSections } from "@/templates/content-page";

const page = getLegalBySlug("terms");

export const metadata: Metadata = page
  ? buildMetadata({
      title: page.title,
      description: page.description,
      path: "/terms",
      status: page.status,
    })
  : {};

export default function TermsPage() {
  if (!page) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ])}
      />
      <ContentPage
        title={page.title}
        description={page.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms" },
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
