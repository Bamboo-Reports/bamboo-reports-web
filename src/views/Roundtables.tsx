import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { MarketingHero } from "@/components/layout/B2BMarketingPage";
import { Button, TrailingArrow } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import CoverShelf, { oldestFirst, type ShelfItem } from "@/components/resources/CoverShelf";
import { GCC_CONNECT_PATH } from "@/components/gcc-connect/content";
import h1bRoundtableImage from "@/assets/roundtable-h1b-shock-strategic-reset.webp";
import marketingAutomationRoundtableImage from "@/assets/roundtable-marketing-automation.webp";

const RNXT_EVENTS = "https://researchnxt.com/resources/events";

/** Roundtable write-ups, hosted on researchnxt.com as the sponsored reports are.
    `released` is the day it ran, or the day the write-up went live when the
    event carries no date. */
const roundtables: ShelfItem[] = [
  {
    href: `${RNXT_EVENTS}/bamboo-reports/h1b-shock-strategic-reset`,
    title: "H-1B Shock or Strategic Reset?\nBengaluru, November 2025",
    released: "2025-11-13",
    cover: h1bRoundtableImage.src,
    external: true,
  },
  {
    href: `${RNXT_EVENTS}/automation-campaign-management/marketing-automation-roundtable`,
    title: "Marketing Automation Roundtable\nMumbai, hosted with Zoho",
    released: "2025-01-13",
    cover: marketingAutomationRoundtableImage.src,
    external: true,
  },
];

/** Roundtables library: a sibling of the Reports page, laid out the same way. */
const Roundtables = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Header />

    <main>
      <MarketingHero
        eyebrow="Resources"
        title="Roundtables"
        description="Closed-door discussions where senior leaders compare notes on the questions shaping their work."
      />

      <Section>
        <Container className="flex flex-col gap-14">
          <SectionHeading eyebrow="Past roundtables" title="Closed-door conversations with senior leaders." />
          <CoverShelf items={oldestFirst(roundtables)} cta="View the roundtable" landscape />
        </Container>
      </Section>

      <Section surface="subtle" bordered spacing="tight">
        <Container className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-title font-display-soft text-ink">Our next roundtables run under GCC Connect.</p>
          <Button asChild variant="outline" className="group">
            <Link href={GCC_CONNECT_PATH}>
              See GCC Connect
              <TrailingArrow />
            </Link>
          </Button>
        </Container>
      </Section>
    </main>

    <Footer />
  </div>
);

export default Roundtables;
