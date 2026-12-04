/**
 * Copy and data for the GCC Connect pages (/gcc-connect and below).
 */

export const GCC_CONNECT_PATH = "/gcc-connect";
export const THEMES_HREF = `${GCC_CONNECT_PATH}#themes`;
export const FORMATS_HREF = `${GCC_CONNECT_PATH}#formats`;
export const H1B_ROUNDTABLE_PATH = `${GCC_CONNECT_PATH}/roundtables/h-1b-shock-or-strategic-reset`;

export const GCC_CONNECT_EMAIL = "sales@researchnxt.com";

// Until the Jotform host and RSVP forms exist, the "Host a roundtable" and
// "Join as a GCC leader" calls to action open an email instead. Swap these
// for the form URLs when the forms are ready.
export const HOST_HREF = `mailto:${GCC_CONNECT_EMAIL}?subject=${encodeURIComponent("Host a GCC Connect roundtable")}`;
export const RSVP_HREF = `mailto:${GCC_CONNECT_EMAIL}?subject=${encodeURIComponent("Join GCC Connect as a GCC leader")}`;

export type ThemeTrack = "AI" | "Industry" | "Engineering" | "City" | "Operations";

export const THEME_TRACKS: ThemeTrack[] = ["AI", "Industry", "Engineering", "City", "Operations"];

export type ThemeSummary = {
  title: string;
  track: ThemeTrack;
  room: string;
  cities: string;
  /** Set once the theme has its own page under /gcc-connect/themes. */
  slug?: string;
};

export const themeHref = (slug: string) => `${GCC_CONNECT_PATH}/themes/${slug}`;

export const THEMES: ThemeSummary[] = [
  { title: "AI coding agents: what really gets faster", track: "AI", room: "Software engineering leaders", cities: "Bengaluru, Pune, Hyderabad", slug: "ai-coding-agents" },
  { title: "Agentic AI: from pilot to production", track: "AI", room: "Data, analytics and AI leaders", cities: "Bengaluru, Hyderabad" },
  { title: "The economics of AI: who pays and how to prove the return", track: "AI", room: "Cloud and infrastructure leaders, CIOs and CTOs", cities: "Bengaluru, Mumbai, Pune, Hyderabad" },
  { title: "The enterprise AI platform: data, governance, cost", track: "AI", room: "CIOs, CTOs and IT heads", cities: "Bengaluru, Mumbai, Pune, Hyderabad" },
  { title: "AI agents in finance operations", track: "AI", room: "Finance and accounting leaders", cities: "Bengaluru, Mumbai, Gurugram" },
  { title: "BFSI: core modernisation under regulation", track: "Industry", room: "Senior leaders at BFSI centres", cities: "Bengaluru, Mumbai, Pune, Gurugram, Hyderabad, Chennai" },
  { title: "Retail and consumer: owning the decision, not only the tools", track: "Industry", room: "Senior leaders at retail and consumer centres", cities: "Bengaluru" },
  { title: "Life sciences: data and AI from trials to patients", track: "Industry", room: "Senior leaders at healthcare and pharma centres", cities: "Bengaluru, Hyderabad" },
  { title: "Software and SaaS: building products from India", track: "Industry", room: "Engineering, product and site leaders", cities: "Bengaluru, Hyderabad" },
  { title: "Design and engineering: the AI-native ER&D centre", track: "Engineering", room: "Engineering, R&D and product leaders", cities: "Bengaluru" },
  { title: "Software-defined products and mobility", track: "Engineering", room: "Senior leaders at automotive and industrial centres", cities: "Bengaluru, Pune, Chennai" },
  { title: "Semiconductor, embedded and systems engineering", track: "Engineering", room: "Senior leaders at hi-tech and electronics centres", cities: "Bengaluru" },
  { title: "Digital manufacturing and industrial autonomy", track: "Engineering", room: "Engineering, digital, IT and supply chain leaders", cities: "City to be confirmed" },
  { title: "Bengaluru: running a centre in India’s densest GCC hub", track: "City", room: "Site, HR, operations and facilities leaders", cities: "Bengaluru" },
  { title: "Hyderabad’s next five years: work, talent and innovation", track: "City", room: "Site, HR, IT and digital leaders", cities: "Hyderabad" },
  { title: "Pune: from engineering hub to product ownership", track: "City", room: "Engineering, IT and site leaders", cities: "Pune" },
  { title: "Mumbai: the finance, risk and compliance centre", track: "City", room: "Finance, risk, site and operations leaders", cities: "Mumbai" },
  { title: "Delhi NCR: scaling a centre outside the southern hubs", track: "City", room: "Site, finance, HR and operations leaders", cities: "Delhi, Gurugram" },
  { title: "The GCC mandate: from delivery centre to owner", track: "Operations", room: "GCC heads, site leaders and operations heads", cities: "Bengaluru, Mumbai" },
  { title: "Talent after AI: skills, careers and performance", track: "Operations", room: "HR and talent leaders", cities: "Bengaluru, Mumbai, Gurugram" },
  { title: "Workplace and commute: offices, hybrid and employee transport", track: "Operations", room: "Facilities, HR and site leaders", cities: "Seven cities" },
  { title: "The second city: expanding to new states and tier-2", track: "Operations", room: "GCC heads, site, operations and facilities leaders", cities: "Bengaluru, Mumbai, Pune, Gurugram, Hyderabad" },
  { title: "Finance shared services to global process ownership", track: "Operations", room: "Finance leaders and shared-services heads", cities: "Bengaluru, Mumbai, Pune, Gurugram" },
  { title: "Cyber resilience, third-party risk and data protection", track: "Operations", room: "Security, privacy, risk and compliance leaders", cities: "Bengaluru, Mumbai, Pune, Gurugram, Hyderabad" },
];

/** Images live in public/gcc-connect. */
export const img = (name: string) => `/gcc-connect/${name}.webp`;
