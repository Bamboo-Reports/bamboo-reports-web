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
