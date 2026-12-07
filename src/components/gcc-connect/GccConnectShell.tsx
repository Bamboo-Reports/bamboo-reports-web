"use client";

import { useEffect, type ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

/**
 * Keeps --gc-header-h on <html> equal to the site header's height, so anchor
 * targets and sticky labels on these pages clear it. The header's
 * announcement strip can wrap, so the height is measured rather than assumed.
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

/** Site header, the page, then the site footer. */
const GccConnectShell = ({ children }: { children: ReactNode }) => {
  useHeaderHeight();
  return (
    <div className="gc-page flex min-h-screen flex-col bg-white text-base leading-[1.6] text-ink">
      <Header />
      <main>{children}</main>
      <Footer showCta={false} />
    </div>
  );
};

export default GccConnectShell;
