export type FeatureItem = {
  id: string;
  title: string;
  description: string;
  benefit: string;
};

export const features: FeatureItem[] = [
  {
    id: "account-discovery",
    title: "Account discovery",
    description:
      "Collect accessible followers and following lists from Instagram profiles you can view.",
    benefit: "Build a clearer picture of who may be connected to your world.",
  },
  {
    id: "manual-discovery",
    title: "Manual discovery",
    description:
      "Select individual accounts while browsing Instagram follower and following lists.",
    benefit: "Stay precise when you already know who belongs on your review list.",
  },
  {
    id: "review-list",
    title: "Review list",
    description:
      "Review discovered accounts before deciding which ones to block.",
    benefit: "Nothing happens automatically — you choose every next step.",
  },
  {
    id: "bulk-blocking",
    title: "Bulk blocking",
    description:
      "Block selected accounts through a controlled process designed for clarity.",
    benefit: "Protect your space without endless one-by-one busywork.",
  },
  {
    id: "bulk-unblocking",
    title: "Bulk unblocking",
    description:
      "Reverse blocking decisions when your boundaries change.",
    benefit: "Stay flexible as your audience and comfort level evolve.",
  },
];

export const howItWorksSteps = [
  {
    step: 1,
    title: "Discover accounts",
    description:
      "Find relevant accounts from accessible follower and following lists, or pick them manually while you browse.",
  },
  {
    step: 2,
    title: "Review and select",
    description:
      "Look through your list, confirm who belongs there, and decide what to do — you remain in control.",
  },
  {
    step: 3,
    title: "Block and post in peace",
    description:
      "Block the accounts you choose, then create and share with fewer distractions from your personal network.",
  },
] as const;

export const useCaseHighlights = [
  {
    title: "Aspiring content creators",
    description:
      "Start posting before you feel ready for everyone you know to watch every attempt.",
  },
  {
    title: "New public accounts",
    description:
      "Launch a creative profile without inviting your entire contacts list into the comments.",
  },
  {
    title: "Personal and public separation",
    description:
      "Keep relatives, colleagues and acquaintances out of the space you are building for an audience.",
  },
  {
    title: "Stronger social boundaries",
    description:
      "Set clearer limits around who can find and interact with you — without going fully private.",
  },
] as const;

export const faqs = [
  {
    question: "What is Post in Peace?",
    answer:
      "Post in Peace is a Chrome extension that helps you discover, review and block Instagram accounts so you can post publicly with stronger personal boundaries.",
  },
  {
    question: "Does it work with Instagram?",
    answer:
      "Yes. The extension currently supports Instagram. Additional platforms may come later, but Instagram is the focus today.",
  },
  {
    question: "Can I block multiple Instagram accounts?",
    answer:
      "Yes. You can review selected accounts and block them through a controlled bulk process. You decide which accounts are included.",
  },
  {
    question: "Can I unblock accounts later?",
    answer:
      "Yes. Bulk unblocking is supported so you can reverse decisions when needed.",
  },
  {
    question: "Does it work with private profiles?",
    answer:
      "Account discovery depends on information that is accessible to you on Instagram. Private profiles and restricted visibility can limit what can be discovered.",
  },
  {
    question: "Is Post in Peace available yet?",
    answer:
      "Not yet. The product is in development and early access signup will open soon.",
  },
  {
    question: "Can Post in Peace guarantee that nobody I know will find my account?",
    answer:
      "No. Post in Peace helps you manage blocking decisions and strengthen boundaries, but it cannot guarantee anonymity or prevent every possible discovery path.",
  },
] as const;
