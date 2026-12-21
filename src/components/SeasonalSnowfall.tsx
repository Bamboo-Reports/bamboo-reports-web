"use client";

import { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

// The season runs from 20 December to 31 December, both days included.
const SEASON_MONTH = 11; // December (Date months count from 0)
const SEASON_FIRST_DAY = 20;
const SEASON_LAST_DAY = 31;

// One flake per ~23,000 px² of screen: about 50 on a laptop, and the floor
// of 20 on a phone, so small screens don't look three times as busy.
const flakeCountFor = (width: number, height: number) =>
  Math.min(50, Math.max(20, Math.round((width * height) / 23000)));

const isSnowSeason = (date: Date) =>
  date.getMonth() === SEASON_MONTH &&
  date.getDate() >= SEASON_FIRST_DAY &&
  date.getDate() <= SEASON_LAST_DAY;

/**
 * Light snowfall over every page, shown only during the season above. The
 * date is read in the visitor's browser, so it switches on and off each
 * year by itself, with no deploy or rebuild. The canvas is fixed to the
 * viewport and ignores the pointer, so it never blocks clicks. The site
 * background is white, so the flakes use a pale brand blue instead of the
 * library's default near-white. It mounts only on the client, and not at
 * all for visitors who ask for reduced motion.
 */
const SeasonalSnowfall = () => {
  const [enabled, setEnabled] = useState(false);
  const [flakeCount, setFlakeCount] = useState(50);

  useEffect(() => {
    setFlakeCount(flakeCountFor(window.innerWidth, window.innerHeight));
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(isSnowSeason(new Date()) && !query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (!enabled) return null;

  return (
    <Snowfall
      // Paler than the brand blue and partly transparent, so a flake
      // drifting over text doesn't read as a stray full stop.
      color="#b5d6ee"
      opacity={[0.35, 0.8]}
      snowflakeCount={flakeCount}
      radius={[1, 3]}
      speed={[0.5, 1.5]}
      wind={[-0.5, 1]}
      style={{
        position: "fixed",
        inset: 0,
        // 100% of the fixed box stops short of the scrollbar; 100vw
        // would spread the canvas over it.
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        // Above page content and the sticky download bar (z-40), below
        // dialogs (z-50) and select menus (z-60).
        zIndex: 45,
      }}
    />
  );
};

export default SeasonalSnowfall;
