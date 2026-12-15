import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { DemoCta, MarketingHero } from "@/components/layout/B2BMarketingPage";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import CoverShelf, { oldestFirst, type ShelfItem } from "@/components/resources/CoverShelf";
import retailAiCover from "@/assets/ai-in-india-retail-consumer-gccs-2026-cover.webp";
import accountIntelligenceCover from "@/assets/gcc-account-intelligence-report-cover.webp";
import momentumSeptemberCover from "@/assets/india-gcc-momentum-report-september-2026-cover.webp";
import momentumDecemberCover from "@/assets/india-gcc-momentum-report-december-2026-cover.webp";
import commuteCover from "@/assets/navigating-corporate-commute-cover.webp";
import cxCover from "@/assets/transforming-cx-cover.webp";

type ReportKind = "sponsored" | "momentum" | "paid";

/** A report on a shelf: portrait (A4) cover, released date to sort on. */
type Report = ShelfItem & { kind: ReportKind };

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
    kind: "paid",
    href: "/reports/gcc-account-intelligence-report",
    title: "GCC Account\nIntelligence Report",
    released: "2026-12-15",
    cover: accountIntelligenceCover.src,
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
    title: "In-depth reports, available to buy.",
  },
];

// Oldest first within a shelf, whatever order entries are added in.
const shelfOf = (kind: ReportKind) => oldestFirst(reports.filter((report) => report.kind === kind));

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
                <CoverShelf items={items} cta="View the report" />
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
