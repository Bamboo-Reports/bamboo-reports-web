import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge only knows Tailwind's default scale, so the custom type
// roles (text-display, text-headline, ...) would read as text colours and be
// dropped when a colour like text-ink follows. Registering them as font sizes
// keeps size and colour from competing.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "display-sm", "headline", "title", "figure-sm", "figure", "figure-lg"] },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * For display only: keeps a one- or two-letter prefix on the same line as the
 * rest of its word ("AI-native", "e-commerce", "C-suite"), so a line never
 * ends on "AI-". Adds an invisible word joiner after the hyphen, so leave
 * values that are submitted or indexed (form options, metadata) untouched.
 */
export const keepShortHyphens = (text: string) => text.replace(/\b([A-Za-z]{1,2})-(?=[A-Za-z])/g, "$1-\u2060");
