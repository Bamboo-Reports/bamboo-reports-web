import { RiArrowRightUpLine } from "@remixicon/react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DemoCta, MarketingHero } from "@/components/layout/B2BMarketingPage";
import { TrailingArrow } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import retailAiCover from "@/assets/ai-in-india-retail-consumer-gccs-2026-cover.webp";
import momentumSeptemberCover from "@/assets/india-gcc-momentum-report-september-2026-cover.webp";
import momentumDecemberCover from "@/assets/india-gcc-momentum-report-december-2026-cover.webp";
import commuteCover from "@/assets/navigating-corporate-commute-cover.webp";
import cxCover from "@/assets/transforming-cx-cover.webp";

type ReportKind = "sponsored" | "momentum" | "paid";

type Report = {
  kind: ReportKind;
  href: string;
  title: string;
  /** Release date (YYYY-MM-DD). The shelf sorts on it, oldest first. */
  released: string;
  /** Portrait (A4) cover. Reports without one show a muted placeholder. */
  cover?: string;
  /** Hosted on researchnxt.com: opens in a new tab with an outward arrow. */
  external?: boolean;
};

const RNXT_REPORTS = "https://researchnxt.com/resources/reports-whitepapers";

const reports: Report[] = [
  {
    kind: "paid",
    href: "/reports/ai-in-india-retail-consumer-gccs-2026",
    title: "AI in India’s Retail &\nConsumer GCCs 2026",
    released: "2026-12-08",
    cover: retailAiCover.src,
  },
  {
    kind: "momentum",
    href: "/reports/india-gcc-momentum-report-december-2026",
    title: "India GCC Momentum Report\nDecember 2026 Edition",
    released: "2026-11-02",
    cover: momentumDecemberCover.src,
  },
  {
    kind: "momentum",
    href: "/reports/india-gcc-momentum-report-september-2026",
    title: "India GCC Momentum Report\nSeptember 2026 Edition",
    released: "2026-09-01",
    cover: momentumSeptemberCover.src,
  },
  {
    kind: "sponsored",
    href: `${RNXT_REPORTS}/navigating-corporate-commute-for-gccs-in-india`,
    title: "Navigating Corporate Commute\nfor GCCs in India",
    released: "2026-02-13",
    cover: commuteCover.src,
    external: true,
  },
  {
    kind: "sponsored",
    href: `${RNXT_REPORTS}/transforming-cx-through-gccs`,
    title: "Transforming CX\nthrough GCCs",
    released: "2024-04-02",
    cover: cxCover.src,
    external: true,
  },
];

/** The page's bands, in page order. The eyebrow names the shelf. */
const SHELVES: { kind: ReportKind; id: string; eyebrow: string; title: string }[] = [
  {
    kind: "sponsored",
    id: "sponsored-reports",
    eyebrow: "Sponsored reports",
    title: "Research produced with industry partners.",
  },
  {
    kind: "momentum",
    id: "gcc-momentum-reports",
    eyebrow: "GCC Momentum reports",
    title: "Every GCC move, tracked. Free to download.",
  },
  {
    kind: "paid",
    id: "paid-reports",
    eyebrow: "Paid reports",
    title: "In-depth sector studies, available to buy.",
  },
];

// Oldest first within a shelf, whatever order entries are added in. ISO dates sort as text.
const shelfOf = (kind: ReportKind) =>
  reports.filter((report) => report.kind === kind).sort((a, b) => a.released.localeCompare(b.released));

/** Internal reports route in-app; Research NXT reports open in a new tab. */
const ReportLink = ({
  report,
  className,
  children,
}: {
  report: Report;
  className: string;
  children: React.ReactNode;
}) =>
  report.external ? (
    <a href={report.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens researchnxt.com in a new tab)</span>
    </a>
  ) : (
    <Link href={report.href} className={className}>
      {children}
    </Link>
  );

/** One shelf of portrait covers on a ruled card spine. */
const ReportShelf = ({ reports }: { reports: Report[] }) => (
  <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-4">
    {reports.map((report, index) => (
      <li
        key={report.href}
        className="motion-safe:animate-rise-in"
        // Stagger caps at two rows so later rows don't lag.
        style={{ animationDelay: `${Math.min(index, 7) * 55}ms` }}
      >
        <ReportLink
          report={report}
          className="group flex h-full flex-col gap-4 border-t border-line pt-4 transition-colors duration-200 ease-out-quart hover:border-primary"
        >
          {report.cover ? (
            <img
              src={report.cover}
              alt=""
              loading="lazy"
              className="mt-1 aspect-[210/297] w-full rounded-md object-cover ring-1 ring-navy/10"
            />
          ) : (
            <span className="mt-1 aspect-[210/297] w-full rounded-md bg-surface-muted" />
          )}
          <h3 className="text-base font-semibold text-ink transition-colors duration-200 group-hover:text-primary">
            {/* Name and edition sit on their own lines at every width, so an
                edition never splits across the name ("Report December"). */}
            {report.title.split("\n").map((part) => (
              <span key={part} className="block">
                {part}
              </span>
            ))}
          </h3>
          <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-primary">
            View the report
            {report.external ? (
              <RiArrowRightUpLine
                className="size-4 shrink-0 transition-transform duration-200 ease-out-quart group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            ) : (
              <TrailingArrow />
            )}
          </span>
        </ReportLink>
      </li>
    ))}
  </ul>
);

/**
 * Reports library, laid out like researchnxt.com's reports & whitepapers
 * page, split into sponsored, GCC Momentum and paid bands.
 */
const Resources = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <MarketingHero
        backgroundImage="/hero-backgrounds/reports.webp"
          eyebrow="Resources"
          title="Reports"
          description="Research and market reports from the team tracking India's GCC ecosystem centre by centre."
        />

        {SHELVES.map((shelf, index) => {
          const items = shelfOf(shelf.kind);
          if (items.length === 0) return null;
          // Bands alternate plain and subtle, as on the rest of the site.
          const subtle = index % 2 === 1;
          return (
            <Section
              key={shelf.kind}
              id={shelf.id}
              surface={subtle ? "subtle" : "default"}
              bordered={index > 0}
              className="scroll-mt-24"
            >
              <Container className="flex flex-col gap-14">
                <SectionHeading eyebrow={shelf.eyebrow} title={shelf.title} />
                <ReportShelf reports={items} />
              </Container>
            </Section>
          );
        })}
      </main>

      <DemoCta title="See the data behind these reports." />

      <Footer showCta={false} />
    </div>
  );
};

export default Resources;
