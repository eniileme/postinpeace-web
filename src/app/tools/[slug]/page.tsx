import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { getToolBySlug, tools } from "@/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { ContentPage, ContentSections } from "@/templates/content-page";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return {};
  }

  return buildMetadata({
    title: tool.title,
    description: tool.description,
    path: `/tools/${tool.slug}`,
    status: tool.status,
    type: "article",
  });
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: tool.title, path: `/tools/${tool.slug}` },
        ])}
      />
      <ContentPage
        eyebrow={tool.eyebrow}
        title={tool.title}
        description={tool.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: tool.title },
        ]}
        notice={
          tool.status === "draft"
            ? "This tool page is a draft and is not yet indexed or listed publicly."
            : undefined
        }
      >
        <ContentSections sections={tool.sections} />
      </ContentPage>
    </>
  );
}
