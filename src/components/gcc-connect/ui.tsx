import Link from "next/link";
import type { ReactNode } from "react";
import { cn, keepShortHyphens } from "@/lib/utils";
import { themeHref, type Theme, type ThemeOption } from "@/components/gcc-connect/content";

/*
 * Building blocks for the GCC Connect pages. Layout, colours and structure
 * follow the GCC Connect design files; type sizes, spacing and page width
 * use the site's own scale (the same as the other marketing pages), so the
 * pages sit at the same size as the rest of bambooreports.com.
 * Phone layout switches at 760px, as in the design.
 */

/** Sections run full width; content sits in the site's page container. */
export const pageX = "";
export const column = "mx-auto w-full max-w-page px-gutter lg:px-8";
/** Section rhythm, as the site's default <Section>. */
export const sectionY = "py-20 sm:py-28";

/** Hero headline: the site's fluid display size, without a size of its own for theme pages that vary it. */
export const h1Base = "m-0 text-balance font-display";
export const h1Class = cn(h1Base, "text-display-sm");
export const h2Class = "m-0 text-balance text-headline font-display-soft text-ink";
export const ledeClass = "m-0 text-lg leading-relaxed text-ink-soft";
export const eyebrowClass = "text-sm font-semibold text-ink-muted";
/**
 * A section's opening label, in the site's own style (as SectionHeading):
 * an orange tick, the label in blue, and a dotted rule out to the edge.
 */
export const Eyebrow = ({ as: Tag = "p", className, children }: { as?: "p" | "figcaption"; className?: string; children: ReactNode }) => (
  <Tag className={cn("m-0 flex items-center gap-3 text-sm font-semibold text-primary", className)}>
    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-[1px] bg-accent" />
    {children}
    <span aria-hidden="true" className="rule-ticks h-px min-w-8 flex-1" />
  </Tag>
);

/** The orange highlight inside dark-hero headlines. */
export const heroHighlight = "text-[hsl(33_100%_62%)]";

export const ArrowIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn("flex-none", className)}
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const buttonVariants = {
  // As the home page hero's "Get a demo": white on orange, deepening on hover.
  orange: "bg-accent text-white hover:bg-accent-deep hover:text-white",
  blue: "bg-primary text-white hover:bg-primary-hover hover:text-white",
  outlineLight: "bg-transparent text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.65)] hover:bg-white/[0.12] hover:text-white",
  outline: "bg-white text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] hover:bg-surface-subtle hover:text-ink",
} as const;

// Matches the site's <Button> sizes.
const buttonSizes = {
  sm: "min-h-9 px-4 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-13 px-7 text-base",
} as const;

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export type GcButtonStyle = {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
};

/** Pill button classes, shared by links (GcButton) and buttons (the forms' submit, ScheduleCallButton). */
export const gcButtonClass = ({ variant = "orange", size = "md", className }: GcButtonStyle & { className?: string }) =>
  cn(
    "inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border-none font-semibold leading-none no-underline transition-colors duration-150",
    focusRing,
    buttonVariants[variant],
    buttonSizes[size],
    className,
  );

type GcButtonProps = GcButtonStyle & {
  href: string;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

/** Pill button link. Internal paths use next/link; hash links a plain anchor. */
export const GcButton = ({ href, variant, size, arrow = false, className, children }: GcButtonProps) => {
  const classes = gcButtonClass({ variant, size, className });
  const content = (
    <>
      {children}
      {arrow ? <ArrowIcon /> : null}
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {content}
    </a>
  );
};

/** A label-over-value pair, as in the strips under each hero. */
export const MetaItem = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-sm text-ink-muted">{label}</span>
    <span className="text-base font-semibold text-ink">{value}</span>
  </div>
);

/** The hairline strip of facts directly under a hero. */
export const MetaStrip = ({ items }: { items: { label: string; value: string }[] }) => (
  <div className={cn(pageX, "border-b border-line py-7")}>
    <div className={cn(column, "flex flex-wrap gap-x-14 gap-y-5")}>
      {items.map((item) => (
        <MetaItem key={item.label} {...item} />
      ))}
    </div>
  </div>
);

export type Crumb = { label: string; href?: string };

/** Breadcrumb on a dark hero. */
export const HeroBreadcrumb = ({ items }: { items: Crumb[] }) => (
  <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 text-sm font-medium text-white/75">
    {items.map((item, index) => (
      <span key={item.label} className="contents">
        {index > 0 ? (
          <span aria-hidden="true" className="py-2 text-white/50 max-[760px]:py-3">
            /
          </span>
        ) : null}
        {item.href ? (
          <Link href={item.href} className={cn("py-2 text-white no-underline hover:text-white max-[760px]:py-3", focusRing)}>
            {item.label}
          </Link>
        ) : (
          <span className="py-2 max-[760px]:py-3" aria-current="page">
            {item.label}
          </span>
        )}
      </span>
    ))}
  </nav>
);

/** The short orange dash used before quote captions and names. */
export const Dash = ({ className }: { className?: string }) => (
  <span aria-hidden="true" className={cn("h-[3px] w-3 flex-none rounded-[2px] bg-accent", className)} />
);

export type TimelineStep = { label: string; title: string; body: string; highlight?: boolean };

/** Vertical timeline: a blue dot per step joined by a rule. The highlighted dot is orange. */
export const Timeline = ({
  steps,
  rule = "bg-line",
  gap = "pb-8",
}: {
  steps: TimelineStep[];
  /** Colour of the joining rule. */
  rule?: string;
  /** Space under each step. */
  gap?: string;
}) => (
  <ol className="m-0 list-none p-0">
    {steps.map((step, index) => {
      const last = index === steps.length - 1;
      return (
        <li key={step.title} className="flex gap-6">
          <div className="flex w-3 flex-none flex-col items-center">
            <span
              aria-hidden="true"
              className={cn("mt-2 size-3 flex-none rounded-full", step.highlight ? "bg-accent" : "bg-primary")}
            />
            {last ? null : <span aria-hidden="true" className={cn("mt-2 w-0.5 flex-1", rule)} />}
          </div>
          <div className={last ? "pb-0" : gap}>
            <div className="text-sm font-semibold text-ink-muted">{step.label}</div>
            <div className="text-lg font-bold leading-[1.3]">{step.title}</div>
            <div className="mt-1 text-base text-ink-soft">{step.body}</div>
          </div>
        </li>
      );
    })}
  </ol>
);

/** The fields a theme list row shows. */
export type ThemeRow = Pick<Theme, "slug" | "title" | "track" | "room" | "cities">;

export const toThemeOption = ({ title, track }: Theme): ThemeOption => ({ title, track });

export const toThemeRow = ({ slug, title, track, room, cities }: Theme): ThemeRow => ({ slug, title, track, room, cities });

/**
 * A list of themes: each row links to the theme's page, with who is in the
 * room under the title and the cities it runs in alongside.
 */
export const ThemeList = ({ themes, className }: { themes: ThemeRow[]; className?: string }) => (
  <ul className={cn("m-0 list-none p-0", className)}>
    {themes.map((theme) => (
      <li key={theme.slug} className="border-t border-line first:border-t-0">
        <Link
          href={themeHref(theme.slug)}
          className={cn(
            focusRing,
            "group grid grid-cols-[minmax(0,1fr)_minmax(0,260px)_auto] items-baseline gap-x-10 gap-y-2 py-5 text-ink no-underline hover:text-ink max-[760px]:grid-cols-[minmax(0,1fr)_auto] max-[760px]:gap-x-4",
          )}
        >
          <span className="flex min-w-0 flex-col gap-1">
            <span className="text-lg font-semibold leading-[1.3] tracking-[-0.01em] transition-colors duration-150 group-hover:text-primary">
              {keepShortHyphens(theme.title)}
            </span>
            <span className="text-base text-ink-soft">{theme.room}</span>
          </span>
          <span className="text-sm leading-[1.5] text-ink-muted max-[760px]:col-start-1">{theme.cities}</span>
          {/* Always visible, so the row reads as a link before any hover. */}
          <ArrowIcon className="size-5 self-center text-primary transition-transform duration-150 group-hover:translate-x-0.5 max-[760px]:col-start-2 max-[760px]:row-span-2 max-[760px]:row-start-1" />
        </Link>
      </li>
    ))}
  </ul>
);
