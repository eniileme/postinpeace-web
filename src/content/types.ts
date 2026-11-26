export type ContentStatus = "draft" | "published";

export type ContentSection = {
  heading?: string;
  body: string[];
};

export type ContentDocument = {
  slug: string;
  title: string;
  description: string;
  status: ContentStatus;
  updatedAt: string;
  sections: ContentSection[];
};

export type GuideDocument = ContentDocument & {
  type: "guide";
  eyebrow?: string;
};

export type ToolDocument = ContentDocument & {
  type: "tool";
  eyebrow?: string;
};

export type UseCaseDocument = ContentDocument & {
  type: "use-case";
  eyebrow?: string;
};

export type LegalDocument = {
  slug: "privacy" | "terms";
  title: string;
  description: string;
  status: ContentStatus;
  updatedAt: string;
  notice: string;
  sections: ContentSection[];
};
