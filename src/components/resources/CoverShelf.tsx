import { RiArrowRightUpLine } from "@remixicon/react";
import Link from "next/link";
import { TrailingArrow } from "@/components/ui/button";

export type ShelfItem = {
  href: string;
  /** "\n" splits the name from its edition or detail line. */
  title: string;
  /** Date (YYYY-MM-DD) the shelf sorts on, oldest first. Undated items
      keep the order they are listed in. */
  released?: string;
  /** Cover image. Items without one show a muted placeholder. */
  cover?: string;
  /** Hosted on researchnxt.com: opens in a new tab with an outward arrow. */
  external?: boolean;
};

// ISO dates sort as text.
export const oldestFirst = <T extends ShelfItem>(items: T[]) =>
  [...items].sort((a, b) => (a.released ?? "").localeCompare(b.released ?? ""));

/** Internal pages route in-app; Research NXT pages open in a new tab. */
const ShelfLink = ({
  item,
  className,
  children,
}: {
  item: ShelfItem;
  className: string;
  children: React.ReactNode;
}) =>
  item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens researchnxt.com in a new tab)</span>
    </a>
  ) : (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );

/**
 * One shelf of covers on a ruled card spine. Reports are portrait A4 covers,
 * four across. Landscape shelves (roundtables) carry 16:9 event banners with
 * sponsor logos in their corners, so they keep that shape and sit three
 * across, wide enough to read.
 */
const CoverShelf = ({
  items,
  cta,
  landscape = false,
}: {
  items: ShelfItem[];
  /** The link line on every card, e.g. "View the report". */
  cta: string;
  landscape?: boolean;
}) => {
  const aspect = landscape ? "aspect-video" : "aspect-[210/297]";
  return (
    <ul
      className={
        landscape
          ? "grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          : "grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4"
      }
    >
      {items.map((item, index) => (
        <li
          key={item.href}
          className="motion-safe:animate-rise-in"
          // Stagger caps at two rows so later rows don't lag.
          style={{ animationDelay: `${Math.min(index, 7) * 55}ms` }}
        >
          <ShelfLink
            item={item}
            className="group flex h-full flex-col gap-4 border-t border-line pt-4 transition-colors duration-200 ease-out-quart hover:border-primary"
          >
            {item.cover ? (
              <img
                src={item.cover}
                alt=""
                loading="lazy"
                className={`mt-1 w-full rounded-md object-cover ring-1 ring-navy/10 ${aspect}`}
              />
            ) : (
              <span className={`mt-1 w-full rounded-md bg-surface-muted ${aspect}`} />
            )}
            <h3
              className="text-base font-semibold text-ink transition-colors duration-200 group-hover:text-primary"
              // A clamped title shows in full on hover.
              title={landscape ? item.title.replace("\n", ", ") : undefined}
            >
              {/* Name and edition sit on their own lines at every width, so an
                  edition never splits across the name ("Report December"). */}
              {/* On landscape shelves the first line is cut at two lines with an
                  ellipsis, since interview titles run long; screen readers
                  still get it whole. The second line is detail (a place, a
                  host), so it steps down to secondary text. */}
              {item.title.split("\n").map((part, line) => (
                <span
                  key={part}
                  className={
                    !landscape
                      ? "block"
                      : line === 0
                        ? "line-clamp-2"
                        : "mt-1 block text-sm font-normal text-ink-muted"
                  }
                >
                  {part}
                </span>
              ))}
            </h3>
            <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-primary">
              {cta}
              {item.external ? (
                <RiArrowRightUpLine
                  className="size-4 shrink-0 transition-transform duration-200 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              ) : (
                <TrailingArrow />
              )}
            </span>
          </ShelfLink>
        </li>
      ))}
    </ul>
  );
};

export default CoverShelf;
