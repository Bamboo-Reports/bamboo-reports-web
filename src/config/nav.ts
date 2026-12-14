/**
 * Single source of truth for the navbar and footer links.
 */

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavGroup = {
  label: string;
  href?: string;
  items: NavItem[];
};

// A to Z, matching the footer column.
export const offerNav: NavItem[] = [
  { label: "GCC ABM", href: "/gcc-abm" },
  { label: "GCC Connect", href: "/gcc-connect" },
  { label: "GCC Intelligence", href: "/gcc-intelligence" },
];

// Grouped the way researchnxt.com groups its libraries: proof and research
// sit together under Resources.
export const resourcesNav: NavItem[] = [
  { label: "Reports", href: "/resources" },
  { label: "Roundtables", href: "/roundtables" },
  { label: "Experts view", href: "/experts-view" },
  { label: "Success stories", href: "/success-stories" },
];

export const primaryNav: (NavItem | NavGroup)[] = [
  { label: "Platform", href: "/platform" },
  { label: "What we offer", items: offerNav },
  { label: "Resources", items: resourcesNav },
  { label: "About us", href: "/about" },
];

export const footerNav: NavGroup[] = [
  { label: "What we offer", items: offerNav },
  { label: "Resources", items: resourcesNav },
  {
    label: "Company",
    items: [
      { label: "Platform", href: "/platform" },
      { label: "About us", href: "/about" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms and conditions", href: "/terms-conditions" },
];

export const SITE_EMAIL = "enquiry@bambooreports.com";
export const LINKEDIN_URL = "https://www.linkedin.com/company/bamboo-reports/";

export function isNavGroup(item: NavItem | NavGroup): item is NavGroup {
  return "items" in item;
}
