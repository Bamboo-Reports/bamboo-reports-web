import { RiCheckLine } from "@remixicon/react";
import Link from "next/link";
import logo from "@/assets/bamboo-logo.svg";
import StructuredData from "@/components/StructuredData";
import { ReportOrderProvider } from "@/components/reports/ReportOrder";
import PackagePicker from "@/components/reports/PackagePicker";
import StickyDownloadBar from "@/components/reports/StickyDownloadBar";
import { cn, keepShortHyphens } from "@/lib/utils";
import reportCover from "@/assets/ai-in-india-retail-consumer-gccs-2026-cover.webp";

const PATH = "/reports/ai-in-india-retail-consumer-gccs-2026";
const TITLE = "AI in India’s Retail & Consumer GCCs 2026";

const ORDER_EMAIL = "enquiry@bambooreports.com";

// From the report's executive summary, as written by the research team: three
// of its seven findings, as the Momentum pages show three.
const FINDINGS = [
  {
    lead: "Six in ten have started on AI.",
    rest: "59% of companies and 62% of capability centres are working on AI, but only 35% of capability centres have AI running live.",
  },
  {
    lead: "Generative AI leads and agents are rising.",
    rest: "Generative AI is the main technology at 43% of AI-\u2060active centres, and 40% are building AI agents.",
  },
  {
    lead: "A small group sets the pace.",
    rest: "12% of companies combine a dedicated AI team in India with AI in live use.",
  },
];

type TocSection = { number: string; title: string; headers?: string };
type TocPart = {
  number: string;
  title: string;
  summary: string;
  sections: TocSection[];
};

// The report's contents page. Each section carries the titles of its pages,
// as each part's opening page lists them.
const TOC: TocPart[] = [
  {
    number: "01",
    title: "The retail and consumer goods GCC market",
    summary:
      "Who these companies are, where they build in India and what their centres do. This is the base for the AI findings that follow.",
    sections: [
      {
        number: "1.1",
        title: "From back office to global capability",
        headers: "How companies and centre types grew over time",
      },
      {
        number: "1.2",
        title: "The market at a glance",
        headers: "Companies and centres by segment · Parent companies by region and revenue",
      },
      {
        number: "1.3",
        title: "Scale and maturity",
        headers: "Centre sizes: a few large centres hold most staff",
      },
      {
        number: "1.4",
        title: "Where they build",
        headers: "Where centres are located, and where new ones go",
      },
      {
        number: "1.5",
        title: "What they build",
        headers: "Types of centre and the functions they run",
      },
      { number: "1.6", title: "Recent moves", headers: "New centres and recent market moves" },
    ],
  },
  {
    number: "02",
    title: "AI in retail and consumer GCCs",
    summary: "How far AI has spread across these centres, who is ahead, what they build with and the talent behind it.",
    sections: [
      {
        number: "2.1",
        title: "How far AI has spread",
        headers: "How many companies and centres use AI",
      },
      {
        number: "2.2",
        title: "Who is ahead",
        headers: "AI adoption by segment and headquarters region · AI adoption by centre size · AI adoption by city",
      },
      {
        number: "2.3",
        title: "The technology choices",
        headers: "Main AI technologies and how much is live · Commercial AI tools in use, by type",
      },
      {
        number: "2.4",
        title: "The vendor mix",
        headers: "AI vendors used by these centres",
      },
      { number: "2.5", title: "Build or buy", headers: "Whether centres build or buy their AI" },
      {
        number: "2.6",
        title: "The AI talent engine",
        headers: "AI roles centres are hiring for · Where AI hiring happens and who does it",
      },
    ],
  },
  {
    number: "03",
    title: "AI use cases in retail and consumer",
    summary: "What these centres use AI for, by area, business function and segment, with seven company cases.",
    sections: [
      {
        number: "3.1",
        title: "The use-case map",
        headers: "Main areas of AI use",
      },
      {
        number: "3.2",
        title: "The top AI use cases",
        headers: "The most common AI use cases",
      },
      {
        number: "3.3",
        title: "AI across the business",
        headers: "Which business functions AI serves",
      },
      {
        number: "3.4",
        title: "Segment playbooks",
        headers: "Leading AI use cases in each segment",
      },
      {
        number: "3.5",
        title: "AI in action",
        headers:
          "Seven company cases: Mercedes-Benz, Coupang, Dick’s Sporting Goods, Tesco, Diageo, Kellanova and Maruti Suzuki",
      },
    ],
  },
  {
    number: "04",
    title: "The AI leaders and the road ahead",
    summary:
      "Who leads on AI, where it is heading, and what it means for centre leaders and for technology and service providers.",
    sections: [
      {
        number: "4.1",
        title: "The AI leaders",
        headers: "The most AI-active companies, ranked · What the top-ranked companies do in India",
      },
      {
        number: "4.2",
        title: "The future of AI in retail and consumer goods",
        headers: "Shifts to expect in the next phase of AI",
      },
      {
        number: "4.3",
        title: "What it means for GCC leaders",
        headers: "The four-stage AI path and where companies stand",
      },
      {
        number: "4.4",
        title: "What it means for technology and service providers",
        headers: "The largest gaps, and where providers fit",
      },
    ],
  },
];

const PACKAGES = [
  {
    name: "Report",
    price: "$699",
    items: ["Full report PDF, single user"],
    cta: "Order the report",
    jotformValue: "Report ($699)",
    popular: false,
  },
  {
    name: "AI Strategic Pack",
    price: "$999",
    items: [
      "The full report",
      "Directory of AI-active GCCs",
      "10 account intelligence reports",
      "45-minute analyst briefing",
      "Directory refresh after six months",
    ],
    cta: "Order the pack",
    jotformValue: "AI Strategic Pack ($999)",
    popular: true,
  },
  {
    name: "Enterprise",
    priceFrom: true,
    price: "$2,499",
    items: ["Everything in the pack", "Company-wide licence", "Custom research or a roundtable"],
    cta: "Order Enterprise",
    jotformValue: "Enterprise (from $2,499)",
    popular: false,
  },
];

type Pack = (typeof PACKAGES)[number];

/*
 * The packages compared as a rate card: one full-width row each, in price
 * order, with the pack's row in navy. Ordering happens in the panel at the top.
 */

const PackageRows = () => (
  <div className="space-y-3">
    {PACKAGES.map((pack: Pack) => (
      <div
        key={pack.name}
        className={cn(
          "grid items-center gap-4 rounded-lg p-5 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_auto] md:gap-8 md:px-8",
          pack.popular ? "bg-navy py-7 text-white" : "border border-primary/20",
        )}
      >
        <div>
          <h3 className={cn("text-lg font-bold tracking-tight", pack.popular ? "text-white" : "text-navy")}>
            {pack.name}
          </h3>
          {pack.popular ? (
            <span className="mt-2 inline-block whitespace-nowrap rounded-full bg-accent px-3 py-1 text-sm font-semibold text-navy">
              Most popular
            </span>
          ) : null}
        </div>
        <ul className="space-y-1.5">
          {pack.items.map((item) => (
            <li
              key={item}
              className={cn(
                "flex gap-3 text-sm leading-snug md:text-base",
                pack.popular ? "text-white/85" : "text-muted-foreground",
              )}
            >
              <RiCheckLine
                aria-hidden
                className={cn("mt-0.5 h-4 w-4 flex-none", pack.popular ? "text-[hsl(33_100%_65%)]" : "text-primary")}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p
          className={cn(
            "text-3xl font-bold tabular-nums tracking-tight md:text-right",
            pack.popular ? "text-white md:text-4xl" : "text-navy",
          )}
        >
          {pack.price}
        </p>
      </div>
    ))}
  </div>
);

/**
 * The order dialog's form: BR - Retail AI Report (Order) on Jotform. Field
 * names and option text are as on the hosted form.
 */
const ORDER_CONFIG = {
  formId: "263403152671047",
  fields: {
    firstName: "q2_q2_textbox0",
    lastName: "q3_q3_textbox1",
    company: "q4_q4_textbox2",
    email: "q5_q5_email3",
    phone: "q6_q6_textbox4",
    jobTitle: "q7_q7_textbox5",
    package: "q8_q8_radio6",
    consent: "q9_q9_checkbox7[]",
  },
  consentValue: "I Agree to Research NXT's Policy T&C",
  reportTitle: TITLE,
  packages: PACKAGES.map((pack) => ({
    name: pack.name,
    price: `${pack.priceFrom ? "From " : ""}${pack.price}`,
    jotformValue: pack.jotformValue,
  })),
  email: ORDER_EMAIL,
};

const FAQS = [
  {
    question: "What does the report cover?",
    answer:
      "Who the global retail and consumer goods companies in India are and what their centres do, how far AI has spread across those centres, the technologies, vendors and talent behind it, the top use cases with seven company cases, and the AI leaders and what comes next for centre leaders and providers.",
    open: true,
  },
  {
    question: "Who is it for?",
    answer:
      "GCC leaders and CXOs benchmarking their AI progress, technology and service providers selling to retail and consumer GCCs, and investors and partners tracking AI in global retail.",
  },
  {
    question: "Which companies are included?",
    answer:
      "The India centres of global retail and consumer goods companies across eight segments: automotive and mobility, two groups of consumer goods makers, electronics and specialty retail, grocery and mass retail, fashion and luxury, restaurants and food brands, and e-commerce. The report lists every company with an AI-active centre in India.",
  },
  {
    question: "How is the data collected?",
    answer:
      "Company, centre, function and headcount data come from the Bamboo Reports GCC Intelligence Platform. AI evidence was gathered for every centre from public sources between 1 and 7 December 2026: job postings, announcements and media reports. Each AI finding is linked to its source.",
  },
  {
    question: "How is the AI Strategic Pack different from the report?",
    answer:
      "The report gives you the full picture. The pack adds the directory of AI-active GCCs, 10 account intelligence reports you choose, a 45-minute analyst briefing and an updated directory six months later.",
  },
  {
    question: "When will I receive it?",
    answer: "After you choose a package, a member of our team will be in touch to confirm the details and share the next steps. The report then comes to you by email.",
  },
];

const BREADCRUMB_SCHEMA = {
  items: [
    { name: "Home", url: "https://bambooreports.com/" },
    { name: "Resources", url: "https://bambooreports.com/resources" },
    { name: TITLE, url: `https://bambooreports.com${PATH}` },
  ],
};

/*
 * Laid out as the India GCC Momentum Report pages are: the title beside an
 * action panel that stays in view, then the cover with the findings, a navy
 * research band and the FAQ. This page adds the report's contents and the
 * packages, since the report is paid.
 */
const eyebrow = "text-sm font-semibold text-primary";
const h2 = "mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-navy md:text-3xl";

// One accordion row style for the contents and the FAQ: a fixed box for the
// arrow, so wrapped lines and the body text line up with the title.
const summaryRow =
  "flex cursor-pointer list-none gap-3 text-base font-semibold text-navy transition-colors hover:text-primary [&::-webkit-details-marker]:hidden";
const arrow =
  "inline-block w-3 shrink-0 self-start text-center text-primary transition-transform group-open:rotate-90 motion-reduce:transition-none";

const RetailConsumerGccAi2026 = () => {
  return (
    <ReportOrderProvider config={ORDER_CONFIG}>
      <div className="min-h-screen bg-background pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
        <StructuredData type="faq" data={{ questions: FAQS }} />
        <StructuredData type="breadcrumb" data={BREADCRUMB_SCHEMA} />
        <div className="flex h-1" aria-hidden>
          <div className="w-2/3 bg-primary" />
          <div className="w-1/3 bg-accent" />
        </div>

        <header className="border-b border-primary/15 bg-background px-4">
          <div className="mx-auto flex max-w-7xl items-center py-4">
            <Link
              href="/"
              className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <img src={logo.src} alt="Bamboo Reports home" width={777} height={336} className="h-10 w-auto md:h-12" />
            </Link>
          </div>
        </header>

        <main className="bg-background px-4 py-10 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(320px,3fr)] lg:gap-x-16 lg:gap-y-0">
            <section className="lg:col-start-1 lg:row-start-1">
              <p className={`hero-rise ${eyebrow}`}>December 2026 Edition</p>
              <h1 className="hero-rise mt-4 text-balance text-4xl font-bold leading-tight text-navy [animation-delay:80ms] md:text-5xl lg:text-[clamp(2rem,3.2vw,2.75rem)]">
                AI in India’s <span className="text-primary">Retail &amp; Consumer GCCs</span>
              </h1>
              <p className="hero-rise mt-4 max-w-3xl text-xl leading-snug text-muted-foreground [animation-delay:120ms] xl:max-w-none xl:whitespace-nowrap xl:text-lg">
                How the India centres of the world’s leading retailers and consumer brands are putting AI to work.
              </p>
              <p className="hero-rise mt-4 text-base leading-relaxed text-muted-foreground [animation-delay:160ms]">
                Who is ahead, what they are building, and the tools, vendors and talent behind it.
              </p>
            </section>

            {/* The packages in short, the chosen one with what it includes; the
                button opens the order form with it picked. The full comparison
                is further down. */}
            <aside
              id="order"
              className="scroll-mt-6 self-start lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:row-span-2"
            >
              <div className="hero-rise rounded-lg border border-primary/20 bg-background p-4 [animation-delay:160ms] sm:p-6">
                <div className="mb-5 h-1 w-14 rounded-full bg-accent" aria-hidden />
                <h2 className="text-2xl font-bold leading-tight tracking-tight text-navy">Order the report</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  From a single-user report to a company-wide licence.
                </p>
                <div className="mt-5">
                  <PackagePicker
                    packages={PACKAGES.map(({ name, price, cta, popular, items }) => ({
                      name,
                      price,
                      cta,
                      popular,
                      items,
                    }))}
                    defaultPackage="AI Strategic Pack"
                    compareHref="#packages"
                  />
                </div>
              </div>
            </aside>

            <section className="lg:col-start-1 lg:row-start-2 lg:mt-12">
              <p className={eyebrow}>In this edition</p>
              <h2 className={h2}>Most have started, few go deep</h2>
              <div className="mt-6 grid items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
                <img
                  src={reportCover.src}
                  alt="Report cover: AI in India’s Retail & Consumer GCCs, December 2026 Edition, by Bamboo Reports"
                  width={1100}
                  height={1556}
                  loading="lazy"
                  className="w-44 justify-self-center rounded-md shadow-xl shadow-navy/25 sm:w-52 sm:justify-self-start md:w-60 lg:w-72"
                />
                <ol className="border-t-2 border-primary">
                  {FINDINGS.map((finding, index) => (
                    <li key={finding.lead} className="flex gap-5 border-b py-4">
                      <span className="min-w-[1.875rem] pt-0.5 text-sm font-bold text-primary">0{index + 1}</span>
                      <p className="text-sm leading-relaxed text-navy md:text-base">
                        <strong className="font-semibold">{finding.lead}</strong> {finding.rest}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          </div>
        </main>

        <section aria-labelledby="contents" className="bg-background px-4 pb-10 md:pb-14">
          <div className="mx-auto max-w-7xl">
            <p className={eyebrow}>What is inside</p>
            <h2 id="contents" className={h2}>
              Four parts, from the market to the leaders
            </h2>
            {/* Parts open like the FAQ; their sections stay in the HTML when
                collapsed, so crawlers still read them. */}
            <div className="mt-6">
              {TOC.map((entry, index) => (
                <details
                  key={entry.title}
                  open={index === 0}
                  className="group border-t border-primary/20 py-3 last:border-b"
                >
                  <summary className={summaryRow}>
                    <span className={arrow}>›</span>
                    <span className="w-6 shrink-0 tabular-nums text-primary">{entry.number}</span>
                    <span>{entry.title}</span>
                  </summary>
                  <div className="pb-2 pl-[3.75rem] pt-2">
                    <p className="text-base leading-relaxed text-muted-foreground">{entry.summary}</p>
                    <ul className="mt-4 flex flex-col gap-3">
                      {entry.sections.map((section) => (
                        <li key={section.number} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3">
                          <span className="text-sm font-semibold leading-6 tabular-nums text-muted-foreground">
                            {section.number}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-base font-semibold leading-6 text-navy">{section.title}</span>
                            {section.headers ? (
                              <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">
                                {section.headers}
                              </span>
                            ) : null}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-4 pl-[3.75rem] text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-navy">Appendices:</span> A. Definitions and research approach · B.
              Directory of AI-active companies · C. Glossary
            </p>
          </div>
        </section>

        <section aria-labelledby="packages" className="bg-background px-4 pb-10 md:pb-14">
          <div className="mx-auto max-w-7xl">
            <h2 id="packages" className={`${h2} mt-0 scroll-mt-8`}>
              What each package includes
            </h2>
            <div className="mt-6">
              <PackageRows />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Prices in US dollars. Enterprise starts at $2,499, with the final price quoted on request.
            </p>
          </div>
        </section>

        <section className="bg-navy px-4 py-10 text-white md:py-14">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold text-[hsl(33_100%_65%)]">How we did the research</p>
            <h2 className="mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
              Every finding traces back to a named centre and a source
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              The report covers every active and upcoming India centre of the global retail and consumer goods companies
              tracked on the{" "}
              <a href="https://bambooreports.com" className="font-semibold text-[hsl(33_100%_65%)] hover:underline">
                Bamboo Reports
              </a>{" "}
              GCC Intelligence Platform. Company, centre, function and headcount data come from the platform. AI
              evidence was gathered for every centre from public sources between 1 and 7 December 2026: company job
              postings, announcements and media reports, with each AI finding linked to its source. The figures reflect
              what is publicly visible, so actual AI use is likely to be higher.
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
                  <summary className={summaryRow}>
                    <span className={arrow}>›</span>
                    {faq.question}
                  </summary>
                  <p className="pl-6 pt-2 text-base leading-relaxed text-muted-foreground">{keepShortHyphens(faq.answer)}</p>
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
              <a href="https://bambooreports.com" className="text-white hover:text-[hsl(33_100%_65%)] hover:underline">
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

        <StickyDownloadBar targetId="order" label="Order the report" icon="arrow" />
      </div>
    </ReportOrderProvider>
  );
};

export default RetailConsumerGccAi2026;
