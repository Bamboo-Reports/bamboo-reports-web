import Link from "next/link";
import RetailReportCover from "@/components/reports/RetailReportCover";
import { Button, TrailingArrow } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * Two promoted spots, as on the last page of the Q3 report: the retail AI
 * report and GCC Connect. Side by side on desktop, stacked on phones.
 */
const FeaturedSpots = () => (
  <Section spacing="tight">
    <Container className="flex flex-col gap-8">
      <SectionHeading
        eyebrow="Reports and roundtables"
        size="title"
        title="Go deeper with our research, or meet the leaders behind the numbers in person"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* The report: its cover, tilted with a second sheet behind it as on the brochure, beside the title. */}
        <div className="flex flex-wrap items-center gap-x-9 gap-y-8 rounded-xl border border-line bg-surface-subtle p-6 sm:flex-nowrap sm:p-9">
          <span className="relative block w-36 flex-none sm:w-40">
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-x-[4%] translate-y-[2%] rotate-[2deg] rounded-md bg-line-strong"
            />
            <RetailReportCover className="relative w-full -rotate-2" />
          </span>
          <div className="flex min-w-0 flex-col items-start gap-2.5">
            <span className="text-sm font-semibold text-ink-muted">Industry report</span>
            <h3 className="text-title font-display-soft text-ink">AI in India’s Retail &amp; Consumer GCCs 2026</h3>
            <p className="text-base leading-relaxed text-ink-soft">
              How the India centres of leading retailers and consumer brands are building with AI
            </p>
            <Button asChild className="group mt-3">
              <Link href="/reports/ai-in-india-retail-consumer-gccs-2026?src=home-retail-ai">
                Order the report
                <TrailingArrow />
              </Link>
            </Button>
          </div>
        </div>

        {/* GCC Connect: the roundtable in session behind the wordmark. */}
        <div className="relative isolate flex min-h-[19rem] overflow-hidden rounded-xl bg-neutral-900 p-6 text-white sm:p-9">
          <img
            src="/gcc-connect/room-in-session.webp"
            alt=""
            width={1512}
            height={794}
            loading="lazy"
            decoding="async"
            className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-[65%_40%] sm:w-[62%]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-neutral-900/75 sm:bg-transparent sm:bg-[linear-gradient(90deg,#171717_38%,rgba(23,23,23,0.7)_55%,rgba(23,23,23,0)_85%)]"
          />
          <div className="flex max-w-[20rem] flex-col items-start justify-center gap-2.5">
            <span className="text-sm font-semibold text-white/70">Roundtables</span>
            <h3 className="text-figure-sm font-display">
              <span className="text-[hsl(33_100%_62%)]">GCC</span> Connect
            </h3>
            <p className="text-lg font-semibold leading-snug">Closed-door roundtables with India’s senior leaders</p>
            <p className="text-base text-white/85">You host. We fill the room.</p>
            <Button asChild className="group mt-3 bg-white text-ink hover:bg-white/90">
              <Link href="/gcc-connect#themes">
                See the themes
                <TrailingArrow />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Container>
  </Section>
);

export default FeaturedSpots;
