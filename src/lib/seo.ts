import type { Metadata } from "next";
import type { Theme } from "@/components/gcc-connect/content";
import { THEMES } from "@/components/gcc-connect/themes";

export const SITE_URL = "https://bambooreports.com";

const DEFAULT_IMAGE = `${SITE_URL}/og-default.png`;
/** Share image for GCC Connect and its theme pages: a roundtable in session. */
const GCC_CONNECT_IMAGE = `${SITE_URL}/gcc-connect/share/gcc-connect.jpg`;
const INDEX_ROBOTS = "index, follow, max-image-preview:large";

interface PageMeta {
  title: string;
  description: string;
  /** Social title when it should differ from the document title. */
  ogTitle?: string;
  /** null removes the share image (e.g. the 404 page). */
  image?: string | null;
  type?: "website" | "article";
  robots?: string;
  /** null omits the canonical URL. Defaults to SITE_URL + path. */
  canonical?: string | null;
}

const PAGE_META = {
  "/": {
    title: "India's Most In-Depth GCC Intelligence | Bamboo Reports",
    description: "Verified India GCC data, account intelligence and analyst-led research for teams selling into India's Global Capability Centres.",
  },
  "/about": {
    title: "About Bamboo Reports | India GCC data, centre by centre",
    description: "Bamboo Reports profiles 6,100+ India GCC centres across 2,400+ parent accounts: what each centre does, who runs it and what it runs on. Built since 2022.",
  },
  "/gcc-intelligence": {
    title: "GCC Intelligence: Account & Market Data | Bamboo Reports",
    description: "Account and market intelligence on India's GCCs: centre-level data by city, sector, function or company, plus reports and custom research.",
  },
  "/gcc-abm": {
    title: "GCC ABM | Account-Based Marketing for GCCs | Bamboo Reports",
    description: "End-to-end ABM campaigns aimed at decision-makers in India's Global Capability Centres. Bamboo Reports supplies the data and runs the campaigns.",
  },
  "/platform": {
    title: "India GCC Intelligence Platform | Bamboo Reports",
    description: "Search India GCC accounts, compare Global Capability centre locations and find the decision-makers behind them with Bamboo Reports.",
  },
  "/success-stories": {
    title: "Success Stories | Bamboo Reports",
    description: "Two client engagements: BFSI GCC strategy for a global IT services firm, and GCC benchmarking, talent and expansion research for a medical device company.",
  },
  "/resources": {
    title: "Resources | India GCC Reports | Bamboo Reports",
    description: "Reports on India's Global Capability Centres, including the India GCC Momentum Report, from the team tracking the market centre by centre.",
  },
  "/experts-view": {
    title: "Experts View: Interviews with GCC Leaders | Bamboo Reports",
    description: "Interviews with senior leaders on building and running Global Capability Centres in India, from employee transport to customer experience.",
  },
  "/roundtables": {
    title: "Roundtables | Bamboo Reports",
    description: "Closed-door roundtables where senior leaders compare notes on the questions shaping their work.",
  },
  "/reports/india-gcc-momentum-report-september-2026": {
    title: "India GCC Momentum Report, September 2026 | Bamboo Reports",
    ogTitle: "India GCC Momentum Report, September 2026 Edition",
    description: "India GCC Momentum Report, September 2026 Edition: 110 centres, 99 companies, 27 cities, 40 first-time entrants, 75K+ announced roles and AI-first centres.",
    image: `${SITE_URL}/gcc/india-gcc-momentum-report-september-2026-share-card.png`,
    type: "article",
  },
  "/reports/india-gcc-momentum-report-december-2026": {
    title: "India GCC Momentum Report, December 2026 | Bamboo Reports",
    ogTitle: "India GCC Momentum Report, December 2026 Edition",
    description: "India GCC Momentum Report, December 2026 Edition: 164 centres, 143 companies, 38 cities, 51 first-time entrants, 80K+ announced roles and an industrial surge.",
    image: `${SITE_URL}/gcc/india-gcc-momentum-report-december-2026-share-card.png`,
    type: "article",
  },
  "/reports/ai-in-india-retail-consumer-gccs-2026": {
    title: "AI in India's Retail & Consumer GCCs 2026 | Bamboo Reports",
    ogTitle: "AI in India's Retail & Consumer GCCs 2026",
    description: "How the India centres of the world's leading retailers and consumer brands are putting AI to work: who is ahead, and the tools, vendors and talent behind it.",
    image: `${SITE_URL}/gcc/ai-in-india-retail-consumer-gccs-2026-share-card.png`,
    type: "article",
  },
  "/reports/gcc-account-intelligence-report": {
    title: "GCC Account Intelligence Report | Bamboo Reports",
    ogTitle: "GCC Account Intelligence Report",
    description: "A $99 report on one company's India capability centres: its centres, technology and AI adoption, deals, hiring, and where vendors can win work.",
    type: "article",
    // TODO: index once the sample cover, sample PDF and order form are in.
    robots: "noindex, follow",
  },
  "/gcc-connect": {
    title: "GCC Connect Roundtables for GCC Leaders | Bamboo Reports",
    description: "Closed-door roundtables with senior leaders of India's GCCs. You host the conversation on one theme; Bamboo Reports picks and fills the room.",
    image: GCC_CONNECT_IMAGE,
  },
  "/gcc-connect/roundtables/h-1b-shock-or-strategic-reset": {
    title: "H-1B Shock or Strategic Reset? | GCC Connect Roundtable",
    description: "Highlights from our November 2025 roundtable in Bengaluru: 15 leaders on how global delivery and decision-making are being rebuilt around India.",
    image: `${SITE_URL}/gcc-connect/share/h-1b-shock-or-strategic-reset.jpg`,
    type: "article",
  },
  "/map-your-gcc-opportunity": {
    title: "Map your India GCC opportunity | Bamboo Reports",
    description: "Map your India GCC opportunity with Bamboo Reports.",
    // Form-only page with no content of its own.
    robots: "noindex, follow",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Bamboo Reports",
    description: "Privacy Policy for Bamboo Reports: how we collect, use and protect your information.",
  },
  "/terms-conditions": {
    title: "Terms & Conditions | Bamboo Reports",
    description: "Terms and Conditions for Bamboo Reports: terms of service, usage rights and user responsibilities.",
  },
  "/thank-you": {
    title: "Thank You | Bamboo Reports",
    description: "Thank you for reaching out to Bamboo Reports. Our team will review your request and get in touch shortly.",
    robots: "noindex, follow",
  },
} satisfies Record<string, PageMeta>;

export type SitePath = keyof typeof PAGE_META;

export const NOT_FOUND_META: PageMeta = {
  title: "Page Not Found | Bamboo Reports",
  description: "The requested Bamboo Reports page could not be found.",
  robots: "noindex, follow",
  image: null,
  canonical: null,
};

export const buildMetadata = (meta: PageMeta, path?: string): Metadata => {
  const canonical =
    meta.canonical === undefined && path ? `${SITE_URL}${path}` : meta.canonical ?? undefined;
  const image = meta.image === undefined ? DEFAULT_IMAGE : meta.image;
  const socialTitle = meta.ogTitle ?? meta.title;

  return {
    title: { absolute: meta.title },
    description: meta.description,
    robots: meta.robots ?? INDEX_ROBOTS,
    alternates: { canonical },
    openGraph: {
      type: meta.type ?? "website",
      title: socialTitle,
      description: meta.description,
      url: canonical,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: meta.description,
      images: image ? [image] : undefined,
    },
  };
};

export const pageMetadata = (path: SitePath): Metadata => buildMetadata(PAGE_META[path], path);

/** Title and description for a page, e.g. to reuse in structured data. */
export const pageMeta = (path: SitePath): PageMeta => PAGE_META[path];

const TITLE_LIMIT = 60;
const DESCRIPTION_LIMIT = 160;
const MIN_TRIMMED_DESCRIPTION = 120;

/**
 * The intro, cut back to whole sentences when it runs past the description
 * limit. If that would leave a stub, the full intro is kept: a slightly long
 * description reads better than a single short line.
 */
const themeDescription = (intro: string) => {
  if (intro.length <= DESCRIPTION_LIMIT) return intro;
  const sentences = intro.match(/[^.!?]+[.!?]+/g) ?? [intro];
  let description = sentences[0].trim();
  for (const sentence of sentences.slice(1)) {
    const next = `${description} ${sentence.trim()}`;
    if (next.length > DESCRIPTION_LIMIT) break;
    description = next;
  }
  return description.length >= MIN_TRIMMED_DESCRIPTION ? description : intro;
};

export const themePath = (theme: Theme) => `/gcc-connect/themes/${theme.slug}`;

/** Metadata for a GCC Connect theme page, built from its copy. */
export const themeMetadata = (theme: Theme): Metadata => {
  const withSuffix = `${theme.title} | GCC Connect`;
  return buildMetadata(
    {
      title: withSuffix.length <= TITLE_LIMIT ? withSuffix : theme.title,
      description: themeDescription(theme.intro),
      image: GCC_CONNECT_IMAGE,
    },
    themePath(theme),
  );
};

/** Indexable paths: PAGE_META in order, then every GCC Connect theme page. Feeds the sitemap. */
export const indexablePaths = (): string[] => [
  ...(Object.keys(PAGE_META) as SitePath[]).filter((path) => {
    const meta: PageMeta = PAGE_META[path];
    return !meta.robots?.includes("noindex");
  }),
  ...THEMES.map(themePath),
];
