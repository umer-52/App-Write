const logos = [
  { name: "Apple", minW: "min-w-[80px]" },
  { name: "Stripe", minW: "min-w-[72px]" },
  { name: "Vercel", minW: "min-w-[88px]" },
  { name: "GitHub", minW: "min-w-[80px]" },
  { name: "Linear", minW: "min-w-[72px]" },
  { name: "Notion", minW: "min-w-[80px]" },
  { name: "Figma", minW: "min-w-[64px]" },
  { name: "Shopify", minW: "min-w-[88px]" },
] as const;

function LogoSVG({ name }: { name: string }) {
  const map: Record<string, JSX.Element> = {
    Apple: (
      <svg viewBox="0 0 814 1000" fill="currentColor" className="h-6 text-white/25 hover:text-white/50 transition-colors">
        <path d="M788 626c-5 14-10 28-16 42-21 46-49 88-83 124-43 47-84 71-122 72-31 1-65-9-101-27-37-19-71-28-102-28-32 0-67 9-105 28C222 855 188 864 154 863c-36-1-76-25-120-70C7 757-21 706-42 647-64 585-75 524-75 463c0-62 11-115 32-161 16-36 38-65 66-87 27-22 57-33 89-33 35 0 72 11 109 32 37 21 63 32 79 32 11 0 41-14 87-42 44-26 81-36 111-32 82 6 143 47 184 123-73 43-110 104-110 183 0 61 23 112 68 153 21 20 45 33 71 40zM518 34c0 48-18 93-52 134-42 48-92 76-147 71-1-6-1-11-1-17 0-46 20-95 55-136 18-21 40-38 67-52 27-13 52-21 76-22 1 7 2 15 2 22z" />
      </svg>
    ),
    Stripe: (
      <svg viewBox="0 0 60 25" fill="currentColor" className="h-5 text-white/25 hover:text-white/50 transition-colors">
        <path d="M59.64 14.28h-8.06v.67c0 2.67 1.33 3.33 3.5 3.33 1.33 0 2.33-.33 3-.5v2.17c-.83.5-2 .83-3.5.83-3.33 0-5.67-1.5-5.67-5.83V14.5c0-3.83 2.17-5.67 4.83-5.67 2.83 0 4.33 2 4.33 5V14.28zM56.14 12c0-2-.83-2.83-2.17-2.83-1.33 0-2.33 1-2.33 2.83v.5h4.5V12zM36.64 9l-1.5.83C34.48 8.17 33.31 7.5 31.81 7.5c-1.83 0-3 .67-3 2.17 0 1.33.83 2 2.67 2.5l1.5.5c2.67.83 4 2.17 4 4.17 0 2.83-2.33 4.33-5.5 4.33-2.33 0-4.17-.83-5.33-2.5l1.67-1.17c.83 1.17 2 1.83 3.67 1.83 2 0 3.17-.83 3.17-2.33 0-1.33-.83-2-2.5-2.5l-1.5-.5c-2.5-.83-4-2.17-4-4.17 0-2.5 2-4 4.83-4 2 0 3.83.67 5 2.17zm-12.5 12H22V7.67h2.17V21zm-1.17-17.67c-.83 0-1.33-.5-1.33-1.33S22.14.67 23 .67s1.33.5 1.33 1.33S23.81 3.33 23 3.33zm-7.33 4.5l2.5.33C18 11 17.33 14.17 17.33 16.5c0 2.5.67 4 1.83 4 1 0 1.5-.83 1.83-2.33l2 .5c-.5 2.5-1.83 4-3.83 4-2.83 0-4-2.5-4-6.17 0-2.17.5-5 1.5-8zm-5.17-.5C8.16 7.33 6 9.5 6 14c0 4.17 2 6.67 4.5 6.67 2.17 0 3.5-1 4.33-3l1.83 1c-1.17 2.5-3 4-6.17 4C6.16 22.67 3.33 19.5 3.33 14c0-5.83 3.17-9 6.67-9 2.67 0 4.33 1.33 5.33 3l-2 1z"/>
      </svg>
    ),
    Vercel: (
      <svg viewBox="0 0 1155 1000" fill="currentColor" className="h-5 text-white/25 hover:text-white/50 transition-colors">
        <path d="M577.344 0L1154.69 1000H0L577.344 0z" />
      </svg>
    ),
    GitHub: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 text-white/25 hover:text-white/50 transition-colors">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    Linear: (
      <svg viewBox="0 0 100 100" fill="currentColor" className="h-6 text-white/25 hover:text-white/50 transition-colors">
        <path d="M1.223 65.132a53.854 53.854 0 0 0 33.645 33.645L1.223 65.132zm1.472-8.742L91.61 97.305A54.04 54.04 0 0 0 97.305 91.61L9.049 3.354a53.93 53.93 0 0 0-6.354 13zm10.59-22.156L89.766 108.41a54.16 54.16 0 0 0 5.68-8.107L23.485 28.126a54.16 54.16 0 0 0-10.2 6.108zm16.98-13.77L102.62 54.22a54.33 54.33 0 0 0-5.124-14.35L40.265 20.464a54.33 54.33 0 0 0-10.001 0zM54.22 97.695 2.305 45.78A54.01 54.01 0 0 0 2.305 54.22l43.475 43.475a54.01 54.01 0 0 0 8.44 0z"/>
      </svg>
    ),
    Notion: (
      <svg viewBox="0 0 100 100" fill="currentColor" className="h-6 text-white/25 hover:text-white/50 transition-colors">
        <path d="M6.017 4.313l55.333-4.087c6.797-.58 8.543-.19 12.817 2.907l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277-1.553 6.807-6.99 7.193L24.467 99.967c-4.08.193-6.023-.39-8.16-3.1L3.02 80.507C.102 76.813 1 74.573 1 71.48V11.507c0-3.287 1.553-6.807 5.017-7.194z"/>
      </svg>
    ),
    Figma: (
      <svg viewBox="0 0 38 57" fill="currentColor" className="h-7 text-white/25 hover:text-white/50 transition-colors">
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/>
        <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z"/>
        <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19z"/>
        <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/>
        <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/>
      </svg>
    ),
    Shopify: (
      <svg viewBox="0 0 109 124" fill="currentColor" className="h-6 text-white/25 hover:text-white/50 transition-colors">
        <path d="M74.7 14.8s-.3-.2-.9-.4c-.1-1-.7-4.5-2.5-7.5-3.5-5.7-8.6-8.1-8.6-8.1l-.7 16.1 12.7-.1zM60.5 14.9L46.7 15c.7-5.6 3.5-9.3 6.1-11.6 2.4 2.7 7.4 9.2 7.7 11.5zm14.2.0l-14.2-.1c-.3-2.5-5.6-9.4-8.2-12.4-1 .7-3.9 3-5.9 8.2-.5 1.3-.9 2.8-1.1 4.3L31 15 22.6 36.4l-6.3 37.9 74.2 13.8-10-50.8-5.8-22.4zM65 31.5l-10.7 5.8-3.6-5.5-1.8-2.8 3.5-3.1 12.6 5.6z"/>
      </svg>
    ),
  };

  return map[name] || (
    <span className="text-sm font-bold text-white/25 tracking-tight uppercase">{name}</span>
  );
}

export default function TrustedBy() {
  const doubled = [...logos, ...logos];

  return (
    <section className="relative py-16 border-t border-b border-white/[0.05] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="text-sm text-white/30 font-medium uppercase tracking-widest">
          Trusted by teams at world-class companies
        </p>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-400 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-400 to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee">
          {doubled.map((logo, i) => (
            <div
              key={i}
              className={`flex-none flex items-center justify-center mx-12 h-10 ${logo.minW}`}
            >
              <LogoSVG name={logo.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
