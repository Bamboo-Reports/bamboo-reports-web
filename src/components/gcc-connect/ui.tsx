import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { themeHref, type ThemeSummary } from "@/components/gcc-connect/content";

/*
 * Building blocks for the GCC Connect pages. Sizes, colours and spacing
 * follow the GCC Connect design files exactly, so they are written as
 * arbitrary values rather than mapped onto the site's fluid type scale.
 * Phone layout switches at 760px, as in the design.
 */

/** Horizontal page padding and the centred 1168px column. */
export const pageX = "px-[6vw]";
export const column = "mx-auto w-full max-w-[1168px]";
/** Section rhythm: 104px top and bottom, 64px on phones. */
export const sectionY = "py-[104px] max-[760px]:py-16";

export const h1Class =
  "m-0 text-balance font-extrabold leading-[1.04] tracking-[-0.03em] max-[760px]:!text-[40px]";
export const h2Class =
  "m-0 text-balance text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-ink max-[760px]:!text-[32px]";
export const ledeClass = "m-0 text-[20px] leading-[1.55] text-ink-soft";
export const eyebrowClass = "text-[15px] font-semibold text-[#5E6672]";
/** The orange highlight inside dark-hero headlines. */
export const heroHighlight = "text-[#FFA940]";

export const ArrowIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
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
  orange: "bg-accent text-ink hover:bg-[#F39A2B] hover:text-ink",
  blue: "bg-primary text-white hover:bg-[#005F9F] hover:text-white",
  outlineLight: "bg-transparent text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.65)] hover:bg-white/[0.12] hover:text-white",
  outline: "bg-white text-ink shadow-[inset_0_0_0_1px_#C5CED8] hover:bg-[#F2F5F8] hover:text-ink",
} as const;

const buttonSizes = {
  sm: "min-h-10 px-5 text-[15px]",
  md: "min-h-12 px-6 text-[16px]",
  lg: "min-h-[52px] px-7 text-[17px]",
} as const;

type GcButtonProps = {
  href: string;
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Pill button link. Internal paths use next/link; mailto and hash links a plain anchor. */
export const GcButton = ({ href, variant = "orange", size = "md", arrow = false, className, children }: GcButtonProps) => {
  const classes = cn(
    "inline-flex items-center gap-2 whitespace-nowrap rounded-full font-semibold leading-none no-underline transition-colors duration-150",
    focusRing,
    buttonVariants[variant],
    buttonSizes[size],
    className,
  );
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
    <span className="text-[14px] text-[#5E6672]">{label}</span>
    <span className="text-[17px] font-semibold text-ink">{value}</span>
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
  <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 text-[15px] font-medium text-[#D5DAE0]">
    {items.map((item, index) => (
      <span key={item.label} className="contents">
        {index > 0 ? (
          <span aria-hidden="true" className="py-2 text-[#9AA3AF]">
            /
          </span>
        ) : null}
        {item.href ? (
          <Link href={item.href} className={cn("py-2 text-white no-underline hover:text-white", focusRing)}>
            {item.label}
          </Link>
        ) : (
          <span className="py-2" aria-current="page">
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

/** Vertical timeline: a dot per step joined by a rule. The highlighted dot is orange. */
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
              className={cn("mt-2 size-3 flex-none rounded-full", step.highlight ? "bg-accent" : "bg-ink")}
            />
            {last ? null : <span aria-hidden="true" className={cn("mt-2 w-0.5 flex-1", rule)} />}
          </div>
          <div className={last ? "pb-0" : gap}>
            <div className="text-[14px] font-semibold text-[#5E6672]">{step.label}</div>
            <div className="text-[20px] font-bold leading-[1.3]">{step.title}</div>
            <div className="mt-1 text-[17px] text-ink-soft">{step.body}</div>
          </div>
        </li>
      );
    })}
  </ol>
);

const themeGrid =
  "grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.15fr)_minmax(0,1fr)_24px] gap-6 px-8 max-[760px]:flex max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-1";

/**
 * The theme list: one row per theme with who is in the room and where it
 * runs. Rows link to a theme page only when that theme has one.
 */
export const ThemeTable = ({ themes, className }: { themes: ThemeSummary[]; className?: string }) => (
  <div className={cn("overflow-hidden rounded-[20px] border border-line bg-white", className)}>
    <div className={cn(themeGrid, "bg-[#FAFBFC] py-4 text-[14px] font-semibold text-[#5E6672] max-[760px]:hidden")}>
      <span>Theme</span>
      <span>In the room</span>
      <span>Cities</span>
      <span />
    </div>
    <ul className="m-0 list-none p-0">
      {themes.map((theme) => {
        const cells = (
          <>
            <span className="text-[18px] font-semibold leading-[1.35]">{theme.title}</span>
            <span className="text-[16px] text-ink-soft">{theme.room}</span>
            <span className="text-[16px] text-ink-soft">{theme.cities}</span>
            {theme.slug ? <ArrowIcon className="size-5 text-primary" /> : <span aria-hidden="true" />}
          </>
        );
        const rowClass = cn(themeGrid, "items-center border-t border-line py-5 text-ink no-underline");
        return (
          <li key={theme.title}>
            {theme.slug ? (
              <Link
                href={themeHref(theme.slug)}
                className={cn(rowClass, focusRing, "transition-colors duration-150 hover:bg-[#F2F5F8] hover:text-ink")}
              >
                {cells}
              </Link>
            ) : (
              <div className={rowClass}>{cells}</div>
            )}
          </li>
        );
      })}
    </ul>
  </div>
);

/**
 * Where a Jotform form will go. Holds the space the form will take so the
 * layout reads as designed until the embed is added.
 */
export const FormPlaceholder = ({ label, minHeight }: { label: string; minHeight: string }) => (
  <div
    data-form-placeholder={label}
    className="flex items-center justify-center rounded-[10px] border border-dashed border-[#C5CED8] bg-white/60 px-6 py-10 text-center text-[15px] font-medium text-[#5E6672]"
    style={{ minHeight }}
  >
    {label}: Jotform form to come
  </div>
);

/** A rounded card with an eyebrow, title, one line and its buttons; used in the closing call to action. */
export const CtaCard = ({
  eyebrow,
  title,
  body,
  surface,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  surface: "white" | "subtle";
  children: ReactNode;
}) => (
  <div
    className={cn(
      "flex min-w-0 flex-[1_1_400px] flex-col items-start gap-4 rounded-[24px] p-12 max-[760px]:!p-8",
      surface === "white" ? "bg-white" : "bg-[#F2F5F8]",
    )}
  >
    <div className={eyebrowClass}>{eyebrow}</div>
    <h2 className={cn(h2Class, "text-[40px]")}>{title}</h2>
    <p className="m-0 max-w-[440px] text-[18px] leading-[1.6] text-ink-soft">{body}</p>
    <div className="mt-3 flex flex-wrap gap-3">{children}</div>
  </div>
);
