"use client";

import { useState } from "react";
import { THEME_TRACKS, type ThemeTrack } from "@/components/gcc-connect/content";
import { ThemeTable, focusRing, type ThemeRow } from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

type Filter = ThemeTrack | "All";

const FILTERS: Filter[] = [...THEME_TRACKS, "All"];

/**
 * Track chips over the theme table. Opens on the AI track, as in the design.
 * Takes only the table fields, so the full theme copy stays out of the
 * browser bundle.
 */
const ThemeExplorer = ({ themes }: { themes: ThemeRow[] }) => {
  const [filter, setFilter] = useState<Filter>("AI");
  const isShown = (theme: ThemeRow) => filter === "All" || theme.track === filter;
  const shownCount = themes.filter(isShown).length;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((option) => {
          const on = option === filter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(option)}
              className={cn(
                "min-h-11 cursor-pointer rounded-full border-none px-5 text-sm font-semibold transition-colors",
                focusRing,
                on
                  ? "bg-primary text-white shadow-[inset_0_0_0_1px_hsl(var(--primary))]"
                  : "bg-white text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] hover:bg-surface-subtle",
              )}
            >
              {option === "All" ? `All ${themes.length}` : option}
            </button>
          );
        })}
        <span aria-live="polite" className="ml-auto text-sm tabular-nums text-ink-muted">
          {shownCount} of {themes.length} themes
        </span>
      </div>
      {/* Every theme is rendered; the filter only hides rows, so all 24 links are crawlable. */}
      <ThemeTable themes={themes} isShown={isShown} />
    </div>
  );
};

export default ThemeExplorer;
