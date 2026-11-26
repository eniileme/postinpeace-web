import type { ToolDocument } from "./types";

export const tools: ToolDocument[] = [
  {
    type: "tool",
    slug: "instagram-bulk-blocker",
    title: "Instagram bulk blocker",
    description:
      "Review and block selected Instagram accounts through a controlled workflow designed for personal boundaries.",
    status: "draft",
    updatedAt: "2026-03-25",
    eyebrow: "Chrome extension",
    sections: [
      {
        heading: "Coming soon",
        body: [
          "This page will explain how Post in Peace helps you review and block selected Instagram accounts in bulk — while keeping final decisions in your hands.",
        ],
      },
    ],
  },
  {
    type: "tool",
    slug: "instagram-bulk-unblocker",
    title: "Instagram bulk unblocker",
    description:
      "Reverse blocking decisions when you need to restore access for previously blocked Instagram accounts.",
    status: "draft",
    updatedAt: "2026-03-25",
    eyebrow: "Chrome extension",
    sections: [
      {
        heading: "Coming soon",
        body: [
          "This page will explain how bulk unblocking works in Post in Peace, so you can reverse decisions when your boundaries change.",
        ],
      },
    ],
  },
];
