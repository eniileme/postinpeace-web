import type { ReactNode } from "react";
import {
  Breadcrumbs,
  type BreadcrumbItem,
} from "@/components/layout/breadcrumbs";

type ContentPageProps = {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  notice?: string;
  children: ReactNode;
};

export function ContentPage({
  eyebrow,
  title,
  description,
  breadcrumbs,
  notice,
  children,
}: ContentPageProps) {
  return (
    <article className="section-y">
      <div className="container-site max-w-3xl">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="headline mt-4 text-[length:var(--text-3xl)] text-balance">
          {title}
        </h1>
        <p className="lede mt-5 text-pretty">{description}</p>
        {notice ? (
          <p
            role="note"
            className="mt-6 border border-hot-pink/25 bg-hot-pink/5 px-4 py-3 text-sm text-ink-soft"
          >
            {notice}
          </p>
        ) : null}
        <div className="mt-10 space-y-8">{children}</div>
      </div>
    </article>
  );
}

export function ContentSections({
  sections,
}: {
  sections: { heading?: string; body: string[] }[];
}) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.heading ?? section.body[0]}>
          {section.heading ? (
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              {section.heading}
            </h2>
          ) : null}
          <div className={section.heading ? "mt-3 space-y-3" : "space-y-3"}>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
