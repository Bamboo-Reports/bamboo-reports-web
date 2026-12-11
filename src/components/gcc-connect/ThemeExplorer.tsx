"use client";

import { useState } from "react";
import { THEME_TRACKS, type ThemeTrack } from "@/components/gcc-connect/content";
import { ThemeList, focusRing, type ThemeRow } from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

type Filter = ThemeTrack | "All";

// AI leads; the other tracks follow in alphabetical order; "All" closes the row.
const TRACK_ORDER: ThemeTrack[] = [
  THEME_TRACKS[0],
  ...THEME_TRACKS.slice(1).sort((a, b) => a.localeCompare(b)),
];

const FILTERS: Filter[] = [...TRACK_ORDER, "All"];

/**
 * The themes as an index grouped by track, with underlined text tabs to narrow it
 * to one track. Takes only the row fields, so the full theme copy stays out of the
 * browser bundle.
 */
const ThemeExplorer = ({ themes }: { themes: ThemeRow[] }) => {
  // Opens on the first track. Every track is still rendered, so all the
  // theme links are in the HTML whichever tab is showing.
  const [filter, setFilter] = useState<Filter>(TRACK_ORDER[0]);
  const groups = TRACK_ORDER.map((track) => ({ track, rows: themes.filter((theme) => theme.track === track) }));
  const shownCount = filter === "All" ? themes.length : groups.find((group) => group.track === filter)!.rows.length;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-1">
        {FILTERS.map((option) => {
          const on = option === filter;
          const count = option === "All" ? themes.length : groups.find((group) => group.track === option)!.rows.length;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(option)}
              className={cn(
                "flex min-h-11 cursor-pointer items-baseline gap-2 border-none bg-transparent p-0 text-base transition-colors",
                focusRing,
                on
                  ? "font-semibold text-ink shadow-[inset_0_-2px_0_hsl(var(--accent))]"
                  : "font-medium text-ink-soft shadow-[inset_0_-2px_0_transparent] hover:text-primary",
              )}
            >
              <span className="self-center">{option}</span>
              <span className="self-center text-sm font-medium tabular-nums text-ink-muted">{count}</span>
            </button>
          );
        })}
        <span aria-live="polite" className="sr-only">
          Showing {shownCount} of {themes.length} themes
        </span>
      </div>
      {/* Every track is rendered; the filter only hides groups, so all the theme links are crawlable. */}
      <div className="border-b border-line-strong">
        {groups.map(({ track, rows }) => (
          <section
            key={track}
            aria-label={`${track} themes`}
            className={cn(
              filter === "All" || filter === track
                ? "grid grid-cols-[200px_minmax(0,1fr)] gap-x-10 border-t-2 border-ink max-[760px]:grid-cols-1"
                : "hidden",
            )}
          >
            <div className="self-start py-5 max-[760px]:pb-0 min-[761px]:sticky min-[761px]:top-[var(--gc-header-h,0px)]">
              <h3 className="m-0 text-title font-bold">{track}</h3>
              <p className="m-0 mt-1 text-sm tabular-nums text-ink-muted">{rows.length} themes</p>
            </div>
            <ThemeList themes={rows} />
          </section>
        ))}
      </div>
    </div>
  );
};

export default ThemeExplorer;
