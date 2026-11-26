import type { UseCaseDocument } from "./types";

export const useCases: UseCaseDocument[] = [
  {
    type: "use-case",
    slug: "content-creators",
    title: "For content creators",
    description:
      "Build an audience and post publicly without feeling watched by people from your personal life.",
    status: "draft",
    updatedAt: "2026-03-25",
    eyebrow: "Use case",
    sections: [
      {
        heading: "Coming soon",
        body: [
          "This page will explore how aspiring and active creators can use Post in Peace to protect creative confidence while growing a public presence.",
        ],
      },
    ],
  },
  {
    type: "use-case",
    slug: "separate-personal-and-public-life",
    title: "Separate personal and public life",
    description:
      "Keep your public creative account distinct from relatives, colleagues and acquaintances.",
    status: "draft",
    updatedAt: "2026-03-25",
    eyebrow: "Use case",
    sections: [
      {
        heading: "Coming soon",
        body: [
          "This page will cover the common need to separate personal networks from public posting — without framing anyone as a threat.",
        ],
      },
    ],
  },
];
