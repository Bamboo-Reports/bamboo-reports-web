import { RiCheckLine } from "@remixicon/react";
import Link from "next/link";
import logo from "@/assets/bamboo-logo.svg";
import StructuredData from "@/components/StructuredData";
import { OrderTrigger, ReportOrderProvider } from "@/components/reports/ReportOrder";
import PackagePicker from "@/components/reports/PackagePicker";
import StickyDownloadBar from "@/components/reports/StickyDownloadBar";
import { cn, keepShortHyphens } from "@/lib/utils";

const PATH = "/reports/gcc-account-intelligence-report";
const TITLE = "GCC Account Intelligence Report";

const ORDER_EMAIL = "enquiry@bambooreports.com";

// TODO: a free sample report PDF in public/. The "See a free sample report"
// links show once this is set.
const SAMPLE_PDF = "";

// What every report shows, in place of figures from any one company's report.
const FINDINGS = [
  {
    lead: "Where the account sits in India.",
    rest: "Its centres, cities, services and headcount, centre by centre.",
  },
  {
    lead: "How far it has gone with AI.",
    rest: "Each centre rated on AI adoption, with the evidence behind the rating, its technology install base and digital hiring.",
  },
  {
    lead: "Where vendors can win work.",
    rest: "An opportunity map by vendor sector, with the deals, hiring signals and named stakeholders to approach.",
  },
];

type TocPart = { number: string; title: string; summary: string; pages: string[] };

// The report's eight sections, as the brochure lists them, each with the
// pages it holds. Pages that run long for a large account (the AI evidence,
// the deal log, the opportunity cards) are named once.
const TOC: TocPart[] = [
  {
    number: "01",
    title: "Overview",
    summary: "The account on one page, before the detail.",
    pages: ["Account at a glance"],
  },
  {
    number: "02",
    title: "Company profile",
    summary: "Who the company is, how it is doing worldwide and in India, and the people to know.",
    pages: [
      "Company key facts",
      "Company financials",
      "Company financials – India",
      "SWOT analysis – strengths and weaknesses",
      "SWOT analysis – opportunities and threats",
      "Key contacts",
    ],
  },
  {
    number: "03",
    title: "India footprint and services",
    summary: "Every India centre: where it is, how large it is and the services it runs.",
    pages: [
      "India centre portfolio",
      "Locations and centres",
      "Location exposure",
      "Centre services matrix",
      "Service lines by centre",
    ],
  },
  {
    number: "04",
    title: "Theme strategy",
    summary: "The themes the company is putting its India centres behind, and the business lines they serve.",
    pages: ["Theme exposure by signal", "Business line exposure"],
  },
  {
    number: "05",
    title: "Digital landscape and strategy",
    summary: "The technology the centres run, how far each has gone with AI, and the digital roles they hire for.",
    pages: ["Technology install base", "AI adoption scorecard", "AI evidence by centre", "Digital hiring signals"],
  },
  {
    number: "06",
    title: "Deal strategy",
    summary: "The company’s recent deals, and a log of each one.",
    pages: ["Deal overview", "Deal log"],
  },
  {
    number: "07",
    title: "Hiring strategy",
    summary: "The open roles behind the centres: what, where, how senior, and how long they stay open.",
    pages: ["Hiring trends", "Hiring by function and location", "Seniority and workplace", "Days open", "Senior hiring"],
  },
  {
    number: "08",
    title: "Opportunity map",
    summary: "Where vendors can win work, opportunity by opportunity, and who to approach.",
    pages: ["Opportunity overview", "Opportunity cards", "Who to approach"],
  },
];

// The order form takes all four; the rate card shows the first three, with
// 25 or more in the note under it.
const PACKAGES = [
  {
    name: "Single report",
    price: "$99",
    items: ["One account report as a PDF"],
    cta: "Order the report",
    jotformValue: "Single report ($99)",
    reportCount: 1,
    badge: undefined,
  },
  {
    name: "Pack of 5",
    price: "$249",
    items: ["Five account reports", "$49.80 per report"],
    cta: "Order the pack",
    jotformValue: "Pack of 5 ($249)",
    reportCount: 5,
    badge: undefined,
  },
  {
    name: "Pack of 10",
    price: "$449",
    items: ["Ten account reports", "$44.90 per report", "All eight sections in each report"],
    cta: "Order the pack",
    jotformValue: "Pack of 10 ($449)",
    reportCount: 10,
    badge: "Lowest price per report",
  },
  {
    name: "25 or more",
    price: "On request",
    items: [],
    cta: "Request a quote",
    jotformValue: "25 or more (on request)",
    reportCount: undefined,
    badge: undefined,
  },
];

type Pack = (typeof PACKAGES)[number];

/*
 * The packages compared as a rate card, as on the AI report page: one
 * full-width row each, in price order, with the pack of 10 in navy. 25 or
 * more is in the note under the rows. Ordering happens in the panel at the top.
 */
const PackageRows = () => (
  <div className="space-y-3">
    {PACKAGES.filter((pack) => pack.items.length > 0).map((pack: Pack) => {
      const highlight = Boolean(pack.badge);
      return (
        <div
          key={pack.name}
          className={cn(
            "grid items-center gap-4 rounded-lg p-5 md:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_auto] md:gap-8 md:px-8",
            highlight ? "bg-navy py-7 text-white" : "border border-primary/20",
          )}
        >
          <div>
            <h3 className={cn("text-lg font-bold tracking-tight", highlight ? "text-white" : "text-navy")}>
              {pack.name}
            </h3>
            {pack.badge ? (
              <span className="mt-2 inline-block whitespace-nowrap rounded-full bg-accent px-3 py-1 text-sm font-semibold text-navy">
                {pack.badge}
              </span>
            ) : null}
          </div>
          <ul className="space-y-1.5">
            {pack.items.map((item) => (
              <li
                key={item}
                className={cn(
                  "flex gap-3 text-sm leading-snug md:text-base",
                  highlight ? "text-white/85" : "text-muted-foreground",
                )}
              >
                <RiCheckLine
                  aria-hidden
                  className={cn("mt-0.5 h-4 w-4 flex-none", highlight ? "text-[hsl(33_100%_65%)]" : "text-primary")}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p
            className={cn(
              "text-3xl font-bold tabular-nums tracking-tight md:text-right",
              highlight ? "text-white md:text-4xl" : "text-navy",
            )}
          >
            {pack.price}
          </p>
        </div>
      );
    })}
  </div>
);

/**
 * The order dialog's form on Jotform.
 * TODO: the form is not set up yet. Create it with the package options above
 * (jotformValue, word for word) and a "Companies you want reports on" long-text
 * field, then fill in its ID and field names here. Until then, sending the form
 * shows the email fallback.
 */
const ORDER_CONFIG = {
  formId: "",
  fields: {
    firstName: "q2_firstName",
    lastName: "q3_lastName",
    company: "q4_company",
    email: "q5_email",
    phone: "q6_phone",
    jobTitle: "q7_jobTitle",
    package: "q8_package",
    consent: "q9_consent[]",
    companies: "q10_companies",
  },
  consentValue: "I Agree to Research NXT's Policy T&C",
  reportTitle: TITLE,
  packages: PACKAGES.map((pack) => ({
    name: pack.name,
    price: pack.price,
    jotformValue: pack.jotformValue,
    reportCount: pack.reportCount,
  })),
  email: ORDER_EMAIL,
};

const FAQS = [
  {
    question: "What does the report cover?",
    answer:
      "One company in India: an account overview, company profile and financials, its centres and services, themes, technology and AI adoption, deals, open roles, and an opportunity map showing what to pitch and who to approach.",
    open: true,
  },
  {
    question: "Who is it for?",
    answer:
      "IT service companies, technology vendors and consulting firms planning accounts or preparing a pitch, and GCC teams benchmarking a peer or competitor centre.",
  },
  {
    question: "Can I see a sample first?",
    answer: "Yes. Ask us for a free sample report to see the format and depth before you order.",
  },
  {
    question: "Can I order reports on several companies?",
    answer:
      "Yes. A pack of 5 costs $249 and a pack of 10 costs $449. For 25 or more, we quote after a short call and agree a delivery schedule.",
  },
  {
    question: "How is the data collected?",
    answer:
      "Company, centre, function and headcount data come from the Bamboo Reports GCC Intelligence Platform. AI, technology and hiring signals are read from company job postings, deals from public announcements, and every report is quality-checked before delivery.",
  },
  {
    question: "When will I receive it?",
    answer:
      "Within 2 working days, counted from the day you name the company. Reports are paid upfront and come to you by email.",
  },
];

const BREADCRUMB_SCHEMA = {
  items: [
    { name: "Home", url: "https://bambooreports.com/" },
    { name: "Resources", url: "https://bambooreports.com/resources" },
    { name: TITLE, url: `https://bambooreports.com${PATH}` },
  ],
};

/**
 * Stands in for the report cover, which is still being designed: an A4 card
 * with the report's name. TODO: swap for the cover image.
 */
const CoverPlaceholder = () => (
  <div
    role="img"
    aria-label="Report cover: GCC Account Intelligence Report, by Bamboo Reports"
    className="flex aspect-[1100/1556] w-44 flex-col justify-between justify-self-center rounded-md bg-navy p-5 text-white shadow-xl shadow-navy/25 sm:w-52 sm:justify-self-start md:w-60 lg:w-72"
  >
    <div className="flex h-1" aria-hidden>
      <div className="w-2/3 bg-primary" />
      <div className="w-1/3 bg-accent" />
    </div>
    <div>
      <p className="text-xs font-semibold text-[hsl(33_100%_65%)]">Standard report</p>
      <p className="mt-2 text-2xl font-bold leading-tight md:text-3xl">GCC Account Intelligence Report</p>
    </div>
    <p className="text-xs text-white/70">Bamboo Reports</p>
  </div>
);

/*
 * Laid out as the AI in India's Retail & Consumer GCCs page is: the title
 * beside an order panel that stays in view, then the cover with what every
 * report shows, the contents, the packages, a navy research band and the FAQ.
 */
const eyebrow = "text-sm font-semibold text-primary";
const h2 = "mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-navy md:text-3xl";
const textLink =
  "rounded-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

// One accordion row style for the contents and the FAQ: a fixed box for the
// arrow, so wrapped lines and the body text line up with the title.
const summaryRow =
  "flex cursor-pointer list-none gap-3 text-base font-semibold text-navy transition-colors hover:text-primary [&::-webkit-details-marker]:hidden";
const arrow =
  "inline-block w-3 shrink-0 self-start text-center text-primary transition-transform group-open:rotate-90 motion-reduce:transition-none";

const GccAccountIntelligenceReport = () => {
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
              <h1 className="hero-rise text-balance text-4xl font-bold leading-tight text-navy [animation-delay:80ms] md:text-5xl lg:text-[clamp(2rem,3.2vw,2.75rem)]">
                GCC <span className="text-primary">Account Intelligence Report</span>
              </h1>
              <p className="hero-rise mt-4 max-w-3xl text-xl leading-snug text-muted-foreground [animation-delay:120ms] xl:text-lg">
                A standard report on one company’s capability centres in India.
              </p>
              <p className="hero-rise mt-4 text-base leading-relaxed text-muted-foreground [animation-delay:160ms]">
                Know where the opportunities are before you pitch the account.
              </p>
            </section>

            <aside
              id="order"
              className="scroll-mt-6 self-start lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:row-span-2"
            >
              <div className="hero-rise rounded-lg border border-primary/20 bg-background p-4 [animation-delay:160ms] sm:p-6">
                <div className="mb-5 h-1 w-14 rounded-full bg-accent" aria-hidden />
                <h2 className="text-2xl font-bold leading-tight tracking-tight text-navy">Order a report</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  From one account to a pack for your whole target list.
                </p>
                <div className="mt-5">
                  <PackagePicker
                    packages={PACKAGES.map(({ name, price, cta, badge }) => ({
                      name,
                      price,
                      cta,
                      popular: false,
                      badge,
                    }))}
                    defaultPackage="Single report"
                    compareHref="#packages"
                    sampleHref={SAMPLE_PDF || undefined}
                  />
                </div>
              </div>
            </aside>

            <section className="lg:col-start-1 lg:row-start-2 lg:mt-12">
              <p className={eyebrow}>In every report</p>
              <h2 className={h2}>One account, from its India centres to who to approach</h2>
              <div className="mt-6 grid items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
                <CoverPlaceholder />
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
              What every report covers
            </h2>
            {/* Sections open like the FAQ; their pages stay in the HTML when
                collapsed, so crawlers still read them. */}
            <div className="mt-6">
              {TOC.map((part, index) => (
                <details
                  key={part.title}
                  open={index === 0}
                  className="group border-t border-primary/20 py-3 last:border-b"
                >
                  <summary className={summaryRow}>
                    <span className={arrow}>›</span>
                    <span className="w-6 shrink-0 tabular-nums text-primary">{part.number}</span>
                    <span>{part.title}</span>
                  </summary>
                  <div className="pb-2 pl-[3.75rem] pt-2">
                    <p className="text-base leading-relaxed text-muted-foreground">{part.summary}</p>
                    <ul className="mt-4 flex flex-col gap-3">
                      {part.pages.map((page, pageIndex) => (
                        <li key={page} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3">
                          <span className="text-sm font-semibold leading-6 tabular-nums text-muted-foreground">
                            {Number(part.number)}.{pageIndex + 1}
                          </span>
                          <span className="min-w-0 text-base font-semibold leading-6 text-navy">{page}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-4 pl-[3.75rem] text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-navy">Delivered as a linked PDF:</span> section tabs, bookmarks and
              links take you to any page.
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
              All prices are in US dollars and paid upfront. For 25 or more reports,{" "}
              <OrderTrigger packageName="25 or more" className={cn(textLink, "cursor-pointer")}>
                ask us for a quote
              </OrderTrigger>
              .
            </p>
          </div>
        </section>

        <section className="bg-navy px-4 py-10 text-white md:py-14">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold text-[hsl(33_100%_65%)]">How we did the research</p>
            <h2 className="mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
              Built on the Bamboo Reports GCC Intelligence Platform
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Each report is drawn from the{" "}
              <a href="https://bambooreports.com" className="font-semibold text-[hsl(33_100%_65%)] hover:underline">
                Bamboo Reports
              </a>{" "}
              GCC Intelligence Platform, which tracks the India centres of global companies. Company facts and
              financials come from annual reports; centre headcount from LinkedIn counts and published figures; AI
              ratings, digital and hiring signals from company job postings; deals from announcements, filings and
              media reports. Contacts are verified and dated. Every report is checked against a quality checklist and
              given a final review before delivery.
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
                  <p className="pl-6 pt-2 text-base leading-relaxed text-muted-foreground">
                    {keepShortHyphens(faq.answer)}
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

        <StickyDownloadBar targetId="order" label="Order a report" icon="arrow" />
      </div>
    </ReportOrderProvider>
  );
};

export default GccAccountIntelligenceReport;
