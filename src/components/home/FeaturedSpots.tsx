import Link from "next/link";
import type { ReactNode } from "react";
import accountReportCover from "@/assets/gcc-account-intelligence-report-cover.webp";
import RetailReportCover from "@/components/reports/RetailReportCover";
import { Button, TrailingArrow } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * A promoted report: its cover, tilted with a second sheet behind it as on the
 * brochure, beside the title and a link to order it.
 */
const ReportSpot = ({
  cover,
  title,
  description,
  href,
}: {
  cover: ReactNode;
  title: string;
  description: string;
  href: string;
}) => (
  <div className="flex flex-wrap items-center gap-x-9 gap-y-8 rounded-xl border border-line bg-surface-subtle p-6 sm:flex-nowrap sm:p-9">
    <span className="relative block w-36 flex-none sm:w-40">
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-x-[4%] translate-y-[2%] rotate-[2deg] rounded-md bg-line-strong"
      />
      {cover}
    </span>
    <div className="flex min-w-0 flex-col items-start gap-2.5">
      <h3 className="text-title font-display-soft text-ink">{title}</h3>
      <p className="text-pretty text-base leading-relaxed text-ink-soft">{description}</p>
      <Button asChild className="group mt-3">
        <Link href={href}>
          Order the report
          <TrailingArrow />
        </Link>
      </Button>
    </div>
  </div>
);

/**
 * The promoted spots, as on the last page of the Q3 report: the two reports
 * side by side on wide screens, with GCC Connect across the full width below
 * them. Below 1280px, where two would squeeze each title into a narrow column,
 * all three stack. `from` names the page they sit on, and tags each report
 * link (from-retail-ai, from-account-intel) so orders can be traced to it.
 */
export const FeaturedSpotCards = ({ from }: { from: string }) => (
  <div className="grid gap-6 xl:grid-cols-2">
    <ReportSpot
      cover={<RetailReportCover className="relative w-full -rotate-2" />}
      title="AI in India’s Retail & Consumer GCCs 2026"
      description="How the India centres of the world’s leading retailers and consumer brands are putting AI to work"
      href={`/reports/ai-in-india-retail-consumer-gccs-2026?src=${from}-retail-ai`}
    />
    <ReportSpot
      cover={
        // The cover is pale grey, so a hairline border keeps its edge on the card.
        <img
          src={accountReportCover.src}
          alt="Report cover: GCC Account Intelligence Report, by Bamboo Reports and Research NXT"
          width={1100}
          height={1556}
          loading="lazy"
          decoding="async"
          className="relative block h-auto w-full -rotate-2 rounded-md border border-line shadow-[0_18px_40px_rgba(12,14,18,0.18)]"
        />
      }
      title="GCC Account Intelligence Report"
      description="One company’s capability centres in India, and where the opportunities are before you pitch the account"
      href={`/reports/gcc-account-intelligence-report?src=${from}-account-intel`}
    />

    {/* GCC Connect: the roundtable in session behind the wordmark. */}
    <div className="relative isolate flex min-h-[19rem] overflow-hidden rounded-xl bg-neutral-900 p-6 text-white sm:p-9 xl:col-span-2">
      <img
        src="/gcc-connect/room-in-session.webp"
        alt=""
        width={1512}
        height={794}
        loading="lazy"
        decoding="async"
        className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-[65%_40%] sm:w-[62%] xl:w-[70%]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-neutral-900/75 sm:bg-transparent sm:bg-[linear-gradient(90deg,#171717_38%,rgba(23,23,23,0.7)_55%,rgba(23,23,23,0)_85%)]"
      />
      <div className="flex max-w-[20rem] flex-col items-start justify-center gap-2.5">
        <h3 className="text-figure-sm font-display">
          <span className="text-[hsl(33_100%_62%)]">GCC</span> Connect
        </h3>
        <p className="text-lg font-semibold leading-snug">Closed-door roundtables with India’s senior leaders</p>
        <Button asChild className="group mt-3 bg-white text-ink hover:bg-white/90">
          <Link href="/gcc-connect#themes">
            See the themes
            <TrailingArrow />
          </Link>
        </Button>
      </div>
    </div>
  </div>
);

const FeaturedSpots = () => (
  <Section spacing="tight">
    <Container className="flex flex-col gap-8">
      <SectionHeading
        eyebrow="Reports and roundtables"
        size="title"
        title="Go deeper with our research, or meet the leaders behind the numbers in person"
      />
      <FeaturedSpotCards from="home" />
    </Container>
  </Section>
);

export default FeaturedSpots;
