export const site = {
  name: "Clikkle",
  tagline: "Your backend, minus the hassle",
};

export const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
] as const;

export const footerNav = {
  Products: [
    { label: "Authentication", href: "/features#auth" },
    { label: "Databases", href: "/features#databases" },
    { label: "Storage", href: "/products" },
    { label: "Functions", href: "/products" },
    { label: "Messaging", href: "/products" },
    { label: "Realtime", href: "/features" },
  ],
  Developers: [
    { label: "Documentation", href: "/docs" },
    { label: "API Reference", href: "/docs" },
    { label: "SDKs", href: "/docs" },
    { label: "Integrations", href: "/docs" },
    { label: "Status", href: "https://status.clikkle.io" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "https://clikkle.io/blog" },
    { label: "Careers", href: "https://clikkle.io/careers" },
    { label: "Press", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  Community: [
    { label: "Discord", href: "https://discord.gg/clikkle" },
    { label: "GitHub", href: "https://github.com/clikkle/clikkle" },
    { label: "Twitter", href: "https://twitter.com/clikkle" },
    { label: "YouTube", href: "https://youtube.com/c/clikkle" },
    { label: "Newsletter", href: "/contact" },
  ],
} as const;
