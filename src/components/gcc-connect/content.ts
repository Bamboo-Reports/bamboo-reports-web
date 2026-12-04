/**
 * Copy and data for the GCC Connect pages (/gcc-connect and below).
 */

export const GCC_CONNECT_PATH = "/gcc-connect";
export const THEMES_HREF = `${GCC_CONNECT_PATH}#themes`;
export const FORMATS_HREF = `${GCC_CONNECT_PATH}#formats`;
export const H1B_ROUNDTABLE_PATH = `${GCC_CONNECT_PATH}/roundtables/h-1b-shock-or-strategic-reset`;

export const GCC_CONNECT_EMAIL = "sales@researchnxt.com";

export type GccForm = "host" | "rsvp";

/** The two Jotform forms behind every "Host a roundtable" and "Join as a GCC leader" call to action. */
export const GCC_FORMS: Record<GccForm, { id: string; heading: string; lede: string }> = {
  host: {
    // BR - Host
    id: "263370865915466",
    heading: "Host a roundtable",
    lede: "Tell us the leaders you want to meet. We will come back with themes, cities and a plan.",
  },
  rsvp: {
    // BR - RSVP
    id: "263370689446469",
    heading: "Join as a GCC leader",
    lede: "Seats are by invitation. Tell us who you are and we will invite you when a room fits.",
  },
};

export type ThemeTrack = "AI" | "Industry" | "Engineering" | "City" | "Operations";

export const THEME_TRACKS: ThemeTrack[] = ["AI", "Industry", "Engineering", "City", "Operations"];

/** What the forms' theme dropdown needs: a theme's title and track, without its page copy. */
export type ThemeOption = { title: string; track: ThemeTrack };

export type Theme = {
  number: number;
  /** URL segment under /gcc-connect/themes. */
  slug: string;
  track: ThemeTrack;
  title: string;
  /** The headline is split so its second half can carry the orange highlight. */
  titleLead: string;
  titleHighlight: string;
  /** Who is in the room, short form for the theme tables. */
  room: string;
  /** Who is in the room, long form for the strip under the theme page hero. */
  roomFull: string;
  cities: string;
  dates: string;
  intro: string;
  questions: { question: string; detail: string }[];
  hostPitch: string;
  /** Desktop headline size, as drawn for each theme in the design. */
  headline: { size: number; lineHeight: number; maxWidth?: number };
};

export const themeHref = (slug: string) => `${GCC_CONNECT_PATH}/themes/${slug}`;

/** Images live in public/gcc-connect. */
export const img = (name: string) => `/gcc-connect/${name}.webp`;
