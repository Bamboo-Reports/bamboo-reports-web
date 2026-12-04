import { THEMES } from "@/components/gcc-connect/themes";
import { toThemeOption } from "@/components/gcc-connect/ui";

/**
 * The theme dropdown's list: each theme's title and track only. Pages pass it
 * to the forms as props, so the full theme copy stays out of the browser bundle.
 */
export const THEME_OPTIONS = THEMES.map(toThemeOption);
