import type { LegalDocument } from "./types";

export const legalPages: LegalDocument[] = [
  {
    slug: "privacy",
    title: "Privacy policy",
    description:
      "Draft privacy policy for Post in Peace. Content is under review and should not be treated as final.",
    status: "draft",
    updatedAt: "2026-03-25",
    notice:
      "This privacy policy is a draft shell under legal and product review. It does not yet describe final data practices for the Post in Peace extension or website.",
    sections: [
      {
        heading: "What this page will cover",
        body: [
          "Once reviewed against the actual product implementation, this page will explain what information Post in Peace handles, how it is used, and what choices you have.",
          "We will not invent claims about data collection, storage, security practices or regulatory compliance before those details are confirmed.",
        ],
      },
      {
        heading: "Contact",
        body: [
          "Questions about this draft can be sent to hello@postinpeace.app.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of use",
    description:
      "Draft terms of use for Post in Peace. Content is under review and should not be treated as final.",
    status: "draft",
    updatedAt: "2026-03-25",
    notice:
      "These terms are a draft shell under review. They are not final and may change before public release.",
    sections: [
      {
        heading: "What this page will cover",
        body: [
          "Final terms will describe acceptable use of the Post in Peace website and extension, limitations of the service, and other standard legal provisions.",
          "Until then, please treat this page as a placeholder pending review against the actual product.",
        ],
      },
      {
        heading: "Independence notice",
        body: [
          "Post in Peace is an independent product and is not affiliated with, endorsed by, or sponsored by Instagram or Meta Platforms, Inc.",
        ],
      },
      {
        heading: "Contact",
        body: [
          "Questions about these draft terms can be sent to hello@postinpeace.app.",
        ],
      },
    ],
  },
];
