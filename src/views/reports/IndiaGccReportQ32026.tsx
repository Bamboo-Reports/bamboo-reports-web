import Link from "next/link";
import logo from "@/assets/bamboo-logo.svg";
import JotFormEmbed from "@/components/JotFormEmbed";
import { FeaturedSpotCards } from "@/components/home/FeaturedSpots";
import StickyDownloadBar from "@/components/reports/StickyDownloadBar";
import StructuredData from "@/components/StructuredData";
// Placeholder until the designed cover arrives: replace this file with the
// final cover at the same size (1655x2340), or update width/height below.
import reportCover from "@/assets/india-gcc-momentum-report-december-2026-cover.webp";

const DOWNLOAD_FORM_ID = "263050417985461";

const FINDINGS = [
  {
    lead: "Global responsibilities:",
    rest: "companies brought technology work in-house from external partners and handed India teams product and engineering ownership, not only larger headcounts.",
  },
  {
    lead: "Industrial investment:",
    rest: "industrial companies rose from 4 to 18 and moved into second place behind software and SaaS, building engineering, software and product capabilities alongside manufacturing.",
  },
  {
    lead: "Specialised hiring:",
    rest: "80K+ roles were announced, and technology functions made up 62% of captured job postings, led by software development, data and analytics, cybersecurity and AI/ML.",
  },
];

const FAQS = [
  {
    question: "What does the India GCC Momentum Report cover?",
    answer:
      "A centre-level view of GCC activity in India: new centres, expansions, announced pipeline, hiring signals, city and micro-cluster activity, sector focus pages on industrial and retail, and predictions for the months ahead.",
    open: true,
  },
  {
    question: "Is it free?",
    answer:
      "Yes. Complete the short download form to access the full report at no cost.",
  },
  {
    question: "How is the data collected?",
    answer:
      "From the Bamboo Reports platform, which tracks individual GCC centres across India at coordinate level, enriched by an analyst team since 2022. The report sets out its data conventions up front and describes the platform behind the numbers in its closing section.",
  },
];

const PUBLISHED = { iso: "2026-11", label: "November 2026" };

const FAQ_SCHEMA = { questions: FAQS };

const BREADCRUMB_SCHEMA = {
  items: [
    { name: "Home", url: "https://bambooreports.com/" },
    { name: "Resources", url: "https://bambooreports.com/resources" },
    {
      name: "India GCC Momentum Report, December 2026 Edition",
      url: "https://bambooreports.com/reports/india-gcc-momentum-report-december-2026",
    },
  ],
};

const IndiaGccReportQ32026 = () => {
  return (
    <div className="min-h-screen bg-background pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
      <StructuredData type="faq" data={FAQ_SCHEMA} />
      <StructuredData type="breadcrumb" data={BREADCRUMB_SCHEMA} />
      <StructuredData
        type="report"
        data={{
          path: "/reports/india-gcc-momentum-report-december-2026",
          headline: "India GCC Momentum Report, December 2026 Edition",
          image: "https://bambooreports.com/gcc/india-gcc-report-share-card-q3-2026.png",
          datePublished: PUBLISHED.iso,
        }}
      />
      <div className="flex h-1" aria-hidden>
        <div className="w-2/3 bg-primary" />
        <div className="w-1/3 bg-accent" />
      </div>

      <header className="border-b border-primary/15 bg-background px-4">
        <div className="mx-auto flex max-w-7xl items-center py-4">
          <Link href="/" className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
            <img
              src={logo.src}
              alt="Bamboo Reports home"
              width={777}
              height={336}
              className="h-10 w-auto md:h-12"
            />
          </Link>
        </div>
      </header>

      <main className="bg-background px-4 py-10 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(320px,3fr)] lg:gap-x-16 lg:gap-y-0">
          <section className="lg:col-start-1 lg:row-start-1">
            <p className="hero-rise text-sm font-semibold text-primary">
              December 2026 Edition
            </p>
            <h1 className="hero-rise mt-4 text-balance text-4xl font-bold leading-tight text-navy [animation-delay:80ms] md:text-5xl lg:whitespace-nowrap lg:text-[clamp(2rem,3.2vw,2.75rem)]">
              India GCC <span className="text-primary">Momentum Report</span>
            </h1>
            <p className="hero-rise mt-4 max-w-3xl text-xl leading-snug text-muted-foreground [animation-delay:120ms]">
              GCC investment hits a new high as AI and advanced technology gain ground.
            </p>
            <p className="hero-rise mt-4 text-base leading-relaxed text-muted-foreground [animation-delay:160ms]">
              A centre-level read of who entered, who expanded, and the global
              work India teams are being handed.
            </p>
          </section>

          <aside
            id="download-report"
            className="scroll-mt-6 self-start lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:row-span-2"
          >
            <div className="hero-rise rounded-lg border border-primary/20 bg-background p-4 [animation-delay:160ms] sm:p-6">
              <div className="mb-5 h-1 w-14 rounded-full bg-accent" aria-hidden />
              <h2 className="text-2xl font-bold leading-tight tracking-tight text-navy">
                Download the report
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Complete the form to access your free copy.
              </p>
              <div className="mt-4 overflow-hidden rounded-md border border-primary/15">
                <JotFormEmbed
                  formId={DOWNLOAD_FORM_ID}
                  title="BR - Q3 2026 (Download)"
                  height="539px"
                  autoReloadAfterSubmit
                />
              </div>
            </div>
          </aside>

          <section className="lg:col-start-1 lg:row-start-2 lg:mt-12">
            <p className="text-sm font-semibold text-primary">
              In this edition
            </p>
            <h2 className="mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-navy md:text-3xl">
              Three signals that shaped the GCC market
            </h2>
            <div className="mt-6 grid items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
              <img
                src={reportCover.src}
                alt="Report cover: India GCC Momentum Report, December 2026 Edition, by Bamboo Reports"
                width={1588}
                height={2246}
                loading="lazy"
                className="w-44 justify-self-center rounded-md shadow-xl shadow-navy/25 sm:w-52 sm:justify-self-start md:w-60 lg:w-72"
              />
              <ol className="border-t-2 border-primary">
                {FINDINGS.map((finding, index) => (
                  <li key={finding.lead} className="flex gap-5 border-b py-4">
                    <span className="min-w-[1.875rem] pt-0.5 text-sm font-bold text-primary">
                      0{index + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-navy md:text-base">
                      <strong className="font-semibold">{finding.lead}</strong>{" "}
                      {finding.rest}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </div>
      </main>

      <section aria-labelledby="more-from-us" className="bg-background px-4 pb-10 md:pb-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold text-primary">Reports and roundtables</p>
          <h2
            id="more-from-us"
            className="mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-navy md:text-3xl"
          >
            Go deeper with our research, or meet the leaders behind the numbers in person
          </h2>
          <div className="mt-6">
            <FeaturedSpotCards source="q3-report-retail-ai" />
          </div>
        </div>
      </section>

      <section className="bg-navy px-4 py-10 text-white md:py-14">
        <div className="mx-auto max-w-7xl">
          <div>
            <p className="text-sm font-semibold text-[hsl(33_100%_65%)]">
              About this research
            </p>
            <h2 className="mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
              Counted from the ground up, not estimated from the top down
            </h2>
          </div>
          <p className="mt-3 text-base leading-relaxed text-white/75">
            Research NXT has worked on India&apos;s GCC ecosystem since 2018.
            The report is built on{" "}
            <a
              href="https://bambooreports.com"
              className="font-semibold text-[hsl(33_100%_65%)] hover:underline"
            >
              Bamboo Reports
            </a>
            , our intelligence platform that tracks individual GCC centres
            across India at coordinate level, enriched continuously by our analyst
            team since 2022. Every figure is a count from tracked centres,
            not a modelled estimate, and where a figure depends on company
            disclosure, the report says so.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-10 md:py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-balance text-2xl font-bold leading-snug tracking-tight text-navy md:text-3xl">
            Frequently asked questions
          </h2>
          <div className="mt-6">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                open={faq.open}
                className="group border-t border-primary/20 py-3 last:border-b"
              >
                <summary className="flex cursor-pointer list-none gap-3 text-base font-semibold text-navy transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                  <span className="inline-block w-3 shrink-0 self-start text-center text-primary transition-transform group-open:rotate-90 motion-reduce:transition-none">
                    ›
                  </span>
                  {faq.question}
                </summary>
                <p className="pl-6 pt-2 text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-navy px-4 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 text-xs text-white/70">
          <span>
            &copy; 2026 Bamboo Reports &ndash; A Research NXT Product &middot;{" "}
            <span className="whitespace-nowrap">Pune, India</span>
          </span>
          <span>
            Powered by{" "}
            <a
              href="https://bambooreports.com"
              className="text-white hover:text-[hsl(33_100%_65%)] hover:underline"
            >
              Bamboo Reports
            </a>{" "}
            GCC Intelligence &middot;{" "}
            <a
              href="https://bambooreports.com/privacy-policy"
              className="text-white hover:text-[hsl(33_100%_65%)] hover:underline"
            >
              Privacy policy
            </a>
          </span>
        </div>
      </footer>

      <StickyDownloadBar targetId="download-report" />
    </div>
  );
};

export default IndiaGccReportQ32026;
