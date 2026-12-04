"use client";

import { useState } from "react";
import { THEMES, THEME_TRACKS, type ThemeTrack } from "@/components/gcc-connect/content";
import { ThemeTable, focusRing } from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

type Filter = ThemeTrack | "All";

const FILTERS: Filter[] = [...THEME_TRACKS, "All"];

/** Track chips over the theme table. Opens on the AI track, as in the design. */
const ThemeExplorer = () => {
  const [filter, setFilter] = useState<Filter>("AI");
  const rows = filter === "All" ? THEMES : THEMES.filter((theme) => theme.track === filter);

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
                "min-h-11 cursor-pointer rounded-full border-none px-5 text-[15px] font-semibold",
                focusRing,
                on
                  ? "bg-ink text-white shadow-[inset_0_0_0_1px_var(--ink)]"
                  : "bg-white text-ink shadow-[inset_0_0_0_1px_#C5CED8]",
              )}
            >
              {option === "All" ? `All ${THEMES.length}` : option}
            </button>
          );
        })}
        <span aria-live="polite" className="ml-auto text-[15px] tabular-nums text-[#5E6672]">
          {rows.length} of {THEMES.length} themes
        </span>
      </div>
      <ThemeTable themes={rows} />
    </div>
  );
};

export default ThemeExplorer;
