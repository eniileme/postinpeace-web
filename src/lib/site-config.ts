export const siteConfig = {
  name: "Post in Peace",
  shortName: "Post in Peace",
  tagline: "Post publicly. On your own terms.",
  description:
    "Create, share and grow without worrying about who's watching. Post in Peace helps you discover, review and block accounts on Instagram, so you can focus on what you actually want to share.",
  url: "https://postinpeace.app",
  locale: "en_US",
  email: "hello@postinpeace.app",
  social: {
    // Placeholder until public channels exist
  },
  nav: [
    { label: "Features", href: "/features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Guides", href: "/guides" },
  ] as const,
  footer: {
    product: [
      { label: "Features", href: "/features" },
      { label: "Guides", href: "/guides" },
    ],
    legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Contact", href: "mailto:hello@postinpeace.app" },
    ],
    disclaimer:
      "Post in Peace is an independent product and is not affiliated with, endorsed by, or sponsored by Instagram or Meta Platforms, Inc.",
  },
  earlyAccess: {
    enabled: true,
    comingSoonMessage:
      "Early access signup is coming soon. Check back shortly.",
  },
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
