"use client";

import { RiArrowRightLine, RiDownloadLine } from "@remixicon/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * The phone-only action bar ("Download report" by default). It steps aside
 * while the form it points to is on screen, so the page never offers the same
 * action twice.
 */
const StickyDownloadBar = ({
  targetId,
  label = "Download report",
  icon = "download",
}: {
  targetId: string;
  label?: string;
  icon?: "download" | "arrow";
}) => {
  const Icon = icon === "arrow" ? RiArrowRightLine : RiDownloadLine;
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setFormInView(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  return (
    <div
      aria-hidden={formInView || undefined}
      inert={formInView || undefined}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-primary/15 bg-background/95 px-4 pt-3 backdrop-blur-sm transition-[transform,opacity] duration-300 ease-out pb-[calc(0.75rem+env(safe-area-inset-bottom))] motion-reduce:transition-none lg:hidden ${
        formInView ? "pointer-events-none translate-y-full opacity-0" : ""
      }`}
    >
      <Button asChild size="lg" className="w-full font-semibold">
        <a href={`#${targetId}`}>
          {label}
          <Icon className="ml-2 h-4 w-4" aria-hidden />
        </a>
      </Button>
    </div>
  );
};

export default StickyDownloadBar;
