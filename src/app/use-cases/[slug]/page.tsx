import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { getUseCaseBySlug, useCases } from "@/content";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { ContentPage, ContentSections } from "@/templates/content-page";

type UseCasePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return useCases.map((useCase) => ({ slug: useCase.slug }));
}

export async function generateMetadata({
  params,
}: UseCasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const useCase = getUseCaseBySlug(slug);
  if (!useCase) {
    return {};
  }

  return buildMetadata({
    title: useCase.title,
    description: useCase.description,
    path: `/use-cases/${useCase.slug}`,
    status: useCase.status,
    type: "article",
  });
}

export default async function UseCasePage({ params }: UseCasePageProps) {
  const { slug } = await params;
  const useCase = getUseCaseBySlug(slug);

  if (!useCase) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: useCase.title, path: `/use-cases/${useCase.slug}` },
        ])}
      />
      <ContentPage
        eyebrow={useCase.eyebrow}
        title={useCase.title}
        description={useCase.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: useCase.title },
        ]}
        notice={
          useCase.status === "draft"
            ? "This use-case page is a draft and is not yet indexed or listed publicly."
            : undefined
        }
      >
        <ContentSections sections={useCase.sections} />
      </ContentPage>
    </>
  );
}
