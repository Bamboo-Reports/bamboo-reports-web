"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import {
  GCC_CONNECT_PATH,
  H1B_ROUNDTABLE_PATH,
  THEMES_HREF,
  type ThemeOption,
} from "@/components/gcc-connect/content";
import { FormButton, GccFormsProvider } from "@/components/gcc-connect/GccForms";
import { GcButton, focusRing, pageX } from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

export type GccConnectSection = "roundtables" | "themes" | "past";

const LINKS: { key: GccConnectSection; label: string; href: string }[] = [
  { key: "roundtables", label: "Roundtables", href: GCC_CONNECT_PATH },
  { key: "themes", label: "2027 themes", href: THEMES_HREF },
  { key: "past", label: "Past roundtables", href: H1B_ROUNDTABLE_PATH },
];

/**
 * Keeps --gc-header-h on <html> equal to the site header's height, so the
 * GCC Connect bar can stick directly beneath it. The header's announcement
 * strip can wrap, so the height is measured rather than assumed.
 */
const useHeaderHeight = () => {
  useEffect(() => {
    const header = document.querySelector("body header");
    if (!header) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--gc-header-h", `${header.getBoundingClientRect().height}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--gc-header-h");
    };
  }, []);
};

type FormLinks = {
  /**
   * In-page targets for the bar's "Host a roundtable" and "Join as a GCC
   * leader". Without them, the two open the forms in a dialog.
   */
  formAnchors?: { host: string; rsvp: string };
};

const barLink = cn("cursor-pointer border-none bg-transparent p-0 py-4 text-sm font-medium text-ink no-underline hover:text-primary", focusRing);

/** The GCC Connect section bar. Sticky under the site header on desktop; scrolls away on phones. */
const SubNav = ({ active, formAnchors }: { active: GccConnectSection } & FormLinks) => {
  useHeaderHeight();

  return (
    <div
      className={cn(
        pageX,
        "z-[35] border-y border-line bg-white min-[761px]:sticky min-[761px]:top-[var(--gc-header-h,0px)] max-[760px]:border-t-0",
      )}
    >
      <nav
        aria-label="GCC Connect"
        className="mx-auto flex w-full max-w-page flex-wrap px-gutter lg:px-8 items-center gap-x-8 gap-y-1 max-[760px]:flex-nowrap max-[760px]:overflow-x-auto max-[760px]:whitespace-nowrap max-[760px]:[scrollbar-width:none]"
      >
        <span className="mr-2 py-4 text-sm font-bold">GCC Connect</span>
        {LINKS.map((link) => {
          const current = link.key === active;
          return (
            <Link
              key={link.key}
              href={link.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "py-4 text-sm text-ink no-underline transition-colors hover:text-primary",
                focusRing,
                current
                  ? "font-semibold shadow-[inset_0_-2px_0_hsl(var(--accent))]"
                  : "font-medium shadow-[inset_0_-2px_0_transparent]",
              )}
            >
              {link.label}
            </Link>
          );
        })}
        <span className="ml-auto flex items-center gap-6 max-[760px]:hidden">
          {formAnchors ? (
            <>
              <a href={formAnchors.rsvp} className={barLink}>
                Join as a GCC leader
              </a>
              <GcButton href={formAnchors.host} size="sm">
                Host a roundtable
              </GcButton>
            </>
          ) : (
            <>
              <FormButton form="rsvp" plain className={barLink}>
                Join as a GCC leader
              </FormButton>
              <FormButton form="host" size="sm">
                Host a roundtable
              </FormButton>
            </>
          )}
        </span>
      </nav>
    </div>
  );
};

/** Site header, the GCC Connect bar, the page, then the site footer. */
const GccConnectShell = ({
  active,
  themeOptions,
  children,
  ...formLinks
}: {
  active: GccConnectSection;
  /** Every theme, for the forms' theme dropdown (THEME_OPTIONS). */
  themeOptions: ThemeOption[];
  children: ReactNode;
} & FormLinks) => (
  <GccFormsProvider themeOptions={themeOptions}>
    <div className="gc-page flex min-h-screen flex-col bg-white text-base leading-[1.6] text-ink">
      <Header />
      <SubNav active={active} {...formLinks} />
      <main>{children}</main>
      <Footer showCta={false} />
    </div>
  </GccFormsProvider>
);

export default GccConnectShell;
