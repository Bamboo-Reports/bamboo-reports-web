import { RiArrowRightLine, RiCheckLine } from "@remixicon/react";
import logo from "@/assets/bamboo-logo.svg";
import StructuredData from "@/components/StructuredData";
import { OrderTrigger, ReportOrderProvider } from "@/components/reports/ReportOrder";
import RetailReportCover from "@/components/reports/RetailReportCover";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PATH = "/reports/ai-in-india-retail-consumer-gccs-2026";
const TITLE = "AI in India’s Retail & Consumer GCCs 2026";

const ORDER_EMAIL = "enquiry@bambooreports.com";

// The four headline figures printed on the report's cover.
const NUMBERS = [
  { value: "59%", label: "companies\nworking on AI" },
  { value: "62%", label: "capability centres\nworking on AI" },
  { value: "25%", label: "capability centres\nusing AI daily" },
  { value: "43%", label: "AI work led by\ngenerative AI" },
];

// Who the report is written for, from the front of the report.
const AUDIENCE = [
  {
    who: "GCC leaders and CXOs",
    why: "at retail and consumer companies who want to benchmark their AI progress",
  },
  {
    who: "Technology, consulting and IT service providers",
    why: "selling to retail and consumer GCCs",
  },
  {
    who: "Investors, partners and ecosystem players",
    why: "tracking AI in global retail",
  },
];

type TocChapter = {
  number: string;
  title: string;
  summary?: string;
  sections?: { number: string; title: string; body?: string }[];
};

// The report's four chapters. Section numbers are as in the report; the executive
// summary and appendix are left off the page.
const TOC: TocChapter[] = [
  {
    number: "1",
    title: "Retail & Consumer GCCs in India: the landscape",
    summary:
      "Who these centres are, how the ecosystem has grown, where it is concentrated and what it delivers to parent companies around the world.",
    sections: [
      {
        number: "1.1",
        title: "From back office to global capability",
        body: "How retail and consumer GCCs in India have evolved from support centres into strategic hubs, and the major shifts along the way.",
      },
      {
        number: "1.2",
        title: "The market at a glance",
        body: "The size and shape of the ecosystem: the retail and consumer segments it spans and where the parent companies are headquartered.",
      },
      {
        number: "1.3",
        title: "Scale and maturity",
        body: "How small, mid-size and large centres compare, and which segments run the largest India operations.",
      },
      {
        number: "1.4",
        title: "Where they build",
        body: "The leading cities and the emerging hubs, and how each retail and consumer segment clusters across India.",
      },
      {
        number: "1.5",
        title: "What they build",
        body: "The mandates these centres hold, the business functions they run for their parent companies, and how many serve global markets.",
      },
      {
        number: "1.6",
        title: "Recent moves",
        body: "New centres, expansions and other notable developments shaping the ecosystem.",
      },
      {
        number: "1.7",
        title: "The technology foundation",
        body: "The enterprise platforms that underpin these centres and form the base for their AI programmes.",
      },
    ],
  },
  {
    number: "2",
    title: "AI in Retail & Consumer GCCs",
    summary: "How far AI has spread across these centres, who is ahead, how they are building it and the talent behind it.",
    sections: [
      {
        number: "2.1",
        title: "How far AI has spread",
        body: "The share of centres actively working on AI, and how many have moved to day-to-day use of commercial AI tools.",
      },
      { number: "2.2", title: "Who is ahead", body: "AI leadership by segment, headquarters region, centre size and city." },
      {
        number: "2.3",
        title: "The technology choices",
        body: "The balance of generative AI, agentic AI, machine learning and computer vision, and the tools and platforms in use.",
      },
      { number: "2.4", title: "The vendor landscape", body: "The cloud, model and AI tool providers behind these programmes." },
      {
        number: "2.5",
        title: "Build or buy",
        body: "Which companies build their own AI, which rely on vendors, and which combine both.",
      },
      {
        number: "2.6",
        title: "The AI talent engine",
        body: "The AI roles in highest demand, where AI hiring is concentrated, and which companies have built dedicated AI teams and centres of excellence.",
      },
    ],
  },
  {
    number: "3",
    title: "AI use cases in retail and consumer",
    summary: "What these centres are using AI for, across functions and segments, with real examples.",
    sections: [
      {
        number: "3.1",
        title: "The use-case map",
        body: "Where AI is being applied, from software engineering and enterprise automation to customer experience, merchandising and supply chain.",
      },
      {
        number: "3.2",
        title: "The top AI use cases",
        body: "The use cases that retail and consumer GCCs are investing in most.",
      },
      { number: "3.3", title: "AI across the business", body: "Which business functions are using AI, and for what." },
      {
        number: "3.4",
        title: "Segment playbooks",
        body: "How grocery, e-commerce, fashion, automotive and consumer goods companies each prioritise AI.",
      },
      {
        number: "3.5",
        title: "AI in action",
        body: "Case studies of named companies: the business problem, what the India team is building and the technology behind it.",
      },
    ],
  },
  {
    number: "4",
    title: "The AI leaders and the road ahead",
    summary: "Who is leading, where AI in retail and consumer is heading, and what it means for leaders and providers.",
    sections: [
      {
        number: "4.1",
        title: "The AI leaders",
        body: "The most AI-active retail and consumer GCCs in India, with spotlights on the front-runners.",
      },
      {
        number: "4.2",
        title: "The future of AI in retail and consumer goods",
        body: "What to expect next, and how the role of India centres is likely to change.",
      },
      {
        number: "4.3",
        title: "What it means for GCC leaders",
        body: "How to benchmark your centre against your peers.",
      },
      {
        number: "4.4",
        title: "What it means for technology and service providers",
        body: "Where the opportunities are, by segment, use case and location.",
      },
    ],
  },
];

const PACKAGES = [
  {
    name: "Report",
    price: "$699",
    note: "Single user",
    builds: null,
    items: ["The full AI in India’s Retail & Consumer GCCs report (PDF)"],
    cta: "Order the report",
    jotformValue: "Report ($699)",
    popular: false,
  },
  {
    name: "AI Strategic Pack",
    price: "$999",
    note: "Report, directory and analyst briefing",
    builds: "The report, plus",
    items: [
      "The directory of AI-active retail and consumer GCCs",
      "10 account intelligence reports of your choice",
      "A 45-minute analyst briefing",
      "A directory refresh after six months",
    ],
    cta: "Order the pack",
    jotformValue: "AI Strategic Pack ($999)",
    popular: true,
  },
  {
    name: "Enterprise",
    priceFrom: true,
    price: "$2,499",
    note: "Priced on request",
    builds: "Everything in the pack, plus",
    items: ["A company-wide licence", "Custom research or a GCC Connect roundtable"],
    cta: "Order Enterprise",
    jotformValue: "Enterprise (from $2,499)",
    popular: false,
  },
];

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
      "The India GCC landscape for global retailers and consumer brands, how far AI has spread across these centres, the technologies and vendors in use, the top AI use cases, and the AI leaders.",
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
      "Global retailers and consumer brands with a capability centre in India: grocery and mass retail, fashion, e-commerce, consumer electronics, automotive, and consumer goods makers such as food, beverage and personal care brands.",
  },
  {
    question: "How is the data collected?",
    answer:
      "We track each India centre in our GCC intelligence platform, and our analysts review the job postings on its careers pages for AI work, tools and roles. Each finding links to a named centre and its source.",
  },
  {
    question: "How is the AI Strategic Pack different from the report?",
    answer:
      "The report gives you the full picture. The pack adds the directory of AI-active GCCs, 10 account intelligence reports you choose, a 45-minute analyst briefing and an updated directory six months later.",
  },
  {
    question: "When will I receive it?",
    answer:
      "Order now and get the full report today. We send it to you by email.",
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
 * Laid out as the India GCC Quarterly Report pages are: the title and headline
 * figures beside an action panel that stays in view, the cover with what the
 * report is about, a navy research band, then the detail. Where those pages
 * have a download form, this one has the packages, since the report is paid.
 */
const eyebrow = "text-sm font-semibold text-primary";
const h2 = "mt-3 text-2xl font-bold leading-snug tracking-tight text-navy md:text-3xl";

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
            <img src={logo.src} alt="Bamboo Reports" width={777} height={336} className="h-10 w-auto md:h-12" />
          </div>
        </header>

        <main className="bg-background px-4 py-10 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(320px,3fr)] lg:gap-x-16 lg:gap-y-0">
            <section className="lg:col-start-1 lg:row-start-1">
              <p className={`hero-rise ${eyebrow}`}>Industry report, 2026</p>
              <p className="hero-rise mt-1 text-sm text-muted-foreground">
                Powered by{" "}
                <a href="https://bambooreports.com" className="text-primary hover:underline">
                  Bamboo Reports
                </a>{" "}
                GCC Intelligence
              </p>
              <h1 className="hero-rise mt-5 text-balance text-4xl font-bold leading-tight text-navy [animation-delay:80ms] md:text-5xl lg:text-[clamp(2rem,3.2vw,2.75rem)]">
                AI in India’s Retail &amp; Consumer GCCs <span className="text-primary">2026</span>
              </h1>
              <p className="hero-rise mt-4 text-xl leading-snug text-muted-foreground [animation-delay:120ms]">
                How the India centres of leading retailers and consumer brands are building with AI.
              </p>
              <div className="hero-rise mt-6 overflow-hidden rounded-lg border border-primary/15 bg-transparent [animation-delay:220ms]">
                <dl className="grid grid-cols-2 gap-y-6 p-4 sm:grid-cols-4 sm:gap-y-0 sm:p-6 md:p-7">
                  {NUMBERS.map((stat, index) => (
                    <div
                      key={stat.label}
                      className={cn(
                        index % 2 === 0 ? "" : "border-l border-primary/15 pl-3",
                        index === 0 ? "sm:border-l-0 sm:pl-0" : "sm:border-l sm:border-primary/15 sm:pl-6",
                      )}
                    >
                      <dd className="text-3xl font-bold tabular-nums tracking-tight text-navy sm:text-4xl">
                        {stat.value}
                      </dd>
                      <dt className="mt-1.5 whitespace-pre-line text-[13px] leading-snug text-muted-foreground sm:text-sm">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            {/* The action panel, where the quarterly reports have their download form. */}
            <aside
              id="order"
              className="scroll-mt-6 self-start lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:row-span-2"
            >
              <div className="hero-rise rounded-lg border border-primary/20 bg-background p-4 [animation-delay:160ms] sm:p-6">
                <div className="mb-5 h-1 w-14 rounded-full bg-accent" aria-hidden />
                <h2 className="text-2xl font-bold leading-tight tracking-tight text-navy">Order the report</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Choose a package and tell us where to send it.
                </p>
                <ul className="mt-5 border-b border-primary/15">
                  {PACKAGES.map((pack) => (
                    <li key={pack.name} className="border-t border-primary/15">
                      <OrderTrigger
                        packageName={pack.name}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span className="min-w-0">
                          <span className="block text-base font-semibold text-navy transition-colors group-hover:text-primary">
                            {pack.name}
                          </span>
                          <span
                            className={cn(
                              "block text-sm",
                              pack.popular ? "font-semibold text-accent-deep" : "text-muted-foreground",
                            )}
                          >
                            {pack.popular ? "Most popular" : pack.note}
                          </span>
                        </span>
                        <span className="flex flex-none items-center gap-2.5 text-lg font-bold tabular-nums text-navy">
                          <span>
                            {pack.priceFrom ? <span className="mr-1 text-xs font-semibold">From</span> : null}
                            {pack.price}
                          </span>
                          <RiArrowRightLine
                            aria-hidden
                            className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                          />
                        </span>
                      </OrderTrigger>
                    </li>
                  ))}
                </ul>
                <a href="#packages" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                  Compare what each package includes
                </a>
              </div>
            </aside>

            <section className="lg:col-start-1 lg:row-start-2 lg:mt-12">
              <p className={eyebrow}>About the report</p>
              <h2 className={h2}>What it covers, and who it is for</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                India has become the engine room for the world&apos;s leading retailers and consumer brands. This
                report maps who these global capability centres are, where they operate and what they deliver. It then
                goes inside the AI work they are doing: the technologies, the talent and the use cases that are
                reshaping retail and consumer businesses worldwide.
              </p>
              <div className="mt-8 grid items-center gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
                <RetailReportCover
                  priority
                  className="w-44 justify-self-center shadow-xl shadow-navy/25 sm:w-52 sm:justify-self-start md:w-60 lg:w-64"
                />
                <div>
                  <p className="text-sm font-semibold text-navy">Who this report is for</p>
                  <ul className="mt-3 border-t-2 border-primary">
                    {AUDIENCE.map((group) => (
                      <li key={group.who} className="border-b py-4">
                        <p className="text-sm leading-relaxed md:text-base">
                          <strong className="font-semibold">{group.who}</strong> {group.why}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
        </main>

        <section className="bg-navy px-4 py-10 text-white md:py-12">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold text-[hsl(33_100%_65%)]">How we did the research</p>
            <h2 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-white md:text-3xl">
              Every finding traces back to a named centre and a source
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Built on Research NXT&apos;s GCC intelligence, which tracks the India centres of global companies one
              centre at a time: where each centre is, when it opened and the services it delivers. For this report, our
              analysts reviewed the job postings on each retail and consumer centre&apos;s own careers pages to see what
              AI work is done in India, which tools are used and which roles are hired.
            </p>
          </div>
        </section>

        <section aria-labelledby="contents" className="bg-background px-4 py-10 md:py-14">
          <div className="mx-auto max-w-7xl">
            <p className={eyebrow}>What is inside</p>
            <h2 id="contents" className={h2}>
              Four chapters, from the landscape to the leaders
            </h2>
            {/* Same accordion as the FAQ below. Sections stay in the HTML when collapsed, so crawlers still read them. */}
            <div className="mt-6">
              {TOC.map((chapter, index) => (
                <details
                  key={chapter.title}
                  open={index === 0}
                  className="group border-t border-primary/20 py-3 last:border-b"
                >
                  <summary className="cursor-pointer list-none text-base font-semibold transition-colors hover:text-primary md:text-lg [&::-webkit-details-marker]:hidden">
                    <span className="mr-3 inline-block text-primary transition-transform group-open:rotate-90 motion-reduce:transition-none">
                      ›
                    </span>
                    <span className="mr-3 tabular-nums text-primary">0{chapter.number}</span>
                    {chapter.title}
                  </summary>
                  <div className="pb-3 pl-6 pt-2">
                    {chapter.summary ? (
                      <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{chapter.summary}</p>
                    ) : null}
                    {chapter.sections ? (
                      <ul className="mt-4 flex max-w-3xl flex-col gap-3 sm:gap-4">
                        {chapter.sections.map((section) => (
                          <li key={section.number} className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3">
                            <span className="text-sm font-semibold leading-6 tabular-nums text-muted-foreground">
                              {section.number}
                            </span>
                            <span className="min-w-0">
                              <span className="block text-base font-semibold leading-6">{section.title}</span>
                              {section.body ? (
                                <span className="mt-0.5 hidden text-sm leading-relaxed text-muted-foreground sm:block md:text-base">
                                  {section.body}
                                </span>
                              ) : null}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="packages" className="bg-background px-4 pb-10 md:pb-14">
          <div className="mx-auto max-w-7xl">
            <p className={eyebrow}>Packages</p>
            <h2 id="packages" className={`${h2} scroll-mt-8`}>
              Choose your package
            </h2>
            <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-3 lg:items-stretch">
              {PACKAGES.map((pack) => (
                <div
                  key={pack.name}
                  className={cn(
                    "flex min-w-0 flex-col rounded-lg p-6 md:p-7",
                    pack.popular ? "bg-navy text-white" : "border border-primary/20 bg-background",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={cn(
                        "text-lg font-bold tracking-tight md:text-xl",
                        pack.popular ? "text-white" : "text-navy",
                      )}
                    >
                      {pack.name}
                    </h3>
                    <span
                      className={cn(
                        "text-right text-sm",
                        pack.popular ? "font-semibold text-[hsl(33_100%_65%)]" : "text-muted-foreground",
                      )}
                    >
                      {pack.popular ? "Most popular" : pack.note}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "mt-4 text-3xl font-bold tabular-nums tracking-tight",
                      pack.popular ? "text-white" : "text-navy",
                    )}
                  >
                    {pack.priceFrom ? <span className="mr-2 text-sm font-semibold tracking-normal">From</span> : null}
                    {pack.price}
                  </p>
                  <div className={cn("mt-6 border-t pt-5", pack.popular ? "border-white/20" : "border-primary/15")}>
                    {pack.builds ? (
                      <p className={cn("mb-3 text-sm font-semibold", pack.popular ? "text-white" : "text-foreground")}>
                        {pack.builds}
                      </p>
                    ) : null}
                    <ul className="space-y-3">
                      {pack.items.map((item) => (
                        <li
                          key={item}
                          className={cn(
                            "flex gap-3 text-sm leading-relaxed md:text-base",
                            pack.popular ? "text-white/85" : "text-muted-foreground",
                          )}
                        >
                          <RiCheckLine
                            aria-hidden
                            className={cn(
                              "mt-1 h-4 w-4 flex-none",
                              pack.popular ? "text-[hsl(33_100%_65%)]" : "text-primary",
                            )}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-auto pt-8">
                    <OrderTrigger
                      packageName={pack.name}
                      button={{ size: "lg", variant: pack.popular ? "default" : "outline" }}
                      className={cn(
                        "w-full cursor-pointer font-semibold",
                        pack.popular && "bg-white text-navy hover:bg-white/90",
                      )}
                    >
                      {pack.cta}
                    </OrderTrigger>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Prices in US dollars.</p>
          </div>
        </section>

        <section className="bg-background px-4 pb-10 md:pb-14">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-navy md:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-5">
              {FAQS.map((faq) => (
                <details
                  key={faq.question}
                  open={faq.open}
                  className="group border-t border-primary/20 py-3 last:border-b"
                >
                  <summary className="cursor-pointer list-none text-base font-semibold transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                    <span className="mr-3 inline-block text-primary transition-transform group-open:rotate-90 motion-reduce:transition-none">
                      ›
                    </span>
                    {faq.question}
                  </summary>
                  <p className="max-w-2xl pt-2 text-base leading-relaxed text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-navy px-4 py-5">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 text-xs text-white/70">
            <span>&copy; 2026 Bamboo Reports - A Research NXT Product &middot; Pune, India</span>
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

        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/15 bg-background/95 px-4 pt-3 backdrop-blur-sm pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
          <Button asChild size="lg" className="w-full font-semibold">
            <a href="#packages">
              Order the report
              <RiArrowRightLine className="ml-2 h-4 w-4" aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </ReportOrderProvider>
  );
};

export default RetailConsumerGccAi2026;
