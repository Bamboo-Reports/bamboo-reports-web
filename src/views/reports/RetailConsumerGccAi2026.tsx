import { RiArrowRightLine, RiCheckLine } from "@remixicon/react";
import logo from "@/assets/bamboo-logo.svg";
import StructuredData from "@/components/StructuredData";
import { gcButtonClass } from "@/components/gcc-connect/ui";
import { OrderButton, ReportOrderProvider } from "@/components/reports/ReportOrder";

const PATH = "/reports/ai-in-india-retail-consumer-gccs-2026";
const TITLE = "AI in India’s Retail & Consumer GCCs 2026";

const ORDER_EMAIL = "enquiry@bambooreports.com";

// Who the report is written for, from the front of the report. The first line is
// trimmed so all three sit on one line each in their columns.
const AUDIENCE = [
  {
    who: "GCC leaders and CXOs",
    why: "who want to benchmark their AI progress",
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
    price: "USD 699",
    note: "Single user",
    builds: null,
    items: ["The full AI in India’s Retail & Consumer GCCs report (PDF)"],
    cta: "Order the report",
    jotformValue: "Report (USD 699)",
    popular: false,
  },
  {
    name: "AI Strategic Pack",
    price: "USD 999",
    note: "Report, directory and analyst briefing",
    builds: "The report, plus",
    items: [
      "The directory of AI-active retail and consumer GCCs",
      "10 account intelligence reports of your choice",
      "A 45-minute analyst briefing",
      "A directory refresh after six months",
    ],
    cta: "Order the pack",
    jotformValue: "AI Strategic Pack (USD 999)",
    popular: true,
  },
  {
    name: "Enterprise",
    priceFrom: true,
    price: "USD 2,499",
    note: "Priced on request",
    builds: "Everything in the pack, plus",
    items: ["A company-wide licence", "Custom research or a GCC Connect roundtable"],
    cta: "Order Enterprise",
    jotformValue: "Enterprise (from USD 2,499)",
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

/**
 * The report cover, drawn in code as on the brochure until the designed
 * cover exists: a white A4 sheet with the title and a row of dots, one of
 * them lit. Swap for an <img> of the final cover when there is one.
 */
const ReportCover = ({ className }: { className?: string }) => (
  <div
    role="img"
    aria-label={`Report cover: ${TITLE}, by Bamboo Reports`}
    className={`flex aspect-[1/1.3] flex-col rounded-lg bg-white p-[9%] text-ink shadow-[0_18px_40px_rgba(12,14,18,0.12)] ${className ?? ""}`}
  >
    <div className="flex items-baseline justify-between text-[0.6875rem] leading-none" aria-hidden>
      <span className="font-semibold">Bamboo Reports</span>
      <span className="text-ink-muted">2026</span>
    </div>
    <span className="mt-[11%] h-1 w-9 rounded-full bg-accent" aria-hidden />
    <p className="mt-[8%] text-[1.5rem] font-bold leading-[1.18] tracking-[-0.02em]" aria-hidden>
      AI in India’s Retail &amp; Consumer GCCs
    </p>
    <div className="mt-auto flex items-center justify-between" aria-hidden>
      {Array.from({ length: 13 }, (_, index) => (
        <span
          key={index}
          className={index === 4 ? "size-4 rounded-full bg-primary" : "size-1.5 rounded-full bg-[hsl(var(--primary)/0.25)]"}
        />
      ))}
    </div>
  </div>
);

const column = "mx-auto w-full max-w-7xl";
const h2 = "m-0 text-2xl font-bold leading-snug tracking-tight text-ink md:text-3xl";

const RetailConsumerGccAi2026 = () => {
  return (
    <ReportOrderProvider config={ORDER_CONFIG}>
    <div className="min-h-screen bg-white pb-[calc(4.75rem+env(safe-area-inset-bottom))] text-ink lg:pb-0">
      <StructuredData type="faq" data={{ questions: FAQS }} />
      <StructuredData type="breadcrumb" data={BREADCRUMB_SCHEMA} />

      {/* Hero: title and cover on the brochure's light band. */}
      <div className="bg-surface-subtle px-4">
        <header className={`${column} flex items-center py-5`}>
          <a href="https://bambooreports.com">
            <img src={logo.src} alt="Bamboo Reports" width={777} height={336} className="h-10 w-auto md:h-12" />
          </a>
        </header>
        <div className={`${column} grid items-center gap-10 pb-12 pt-6 md:pb-16 md:pt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16`}>
          <div>
            <h1 className="hero-rise m-0 max-w-[16ch] text-balance text-display-sm font-display text-ink [animation-delay:80ms]">
              {TITLE}
            </h1>
            <p className="hero-rise m-0 mt-5 max-w-[30ch] text-xl leading-snug text-ink-soft [animation-delay:120ms] md:text-2xl">
              How the India centres of leading retailers and consumer brands are building with AI
            </p>
            {/* Takes the reader to the packages; each package's own button opens the order form. */}
            <a href="#packages" className={gcButtonClass({ size: "lg", className: "hero-rise mt-8 [animation-delay:160ms]" })}>
              Order the report
              <RiArrowRightLine className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <ReportCover className="hero-rise w-56 justify-self-start [animation-delay:160ms] sm:w-64 lg:w-72 lg:justify-self-end" />
        </div>
      </div>

      <main className="px-4 py-12 md:py-16">
        <div className={`${column} flex flex-col gap-14`}>
            {/* About the report, and who it is for */}
            <section aria-labelledby="about">
              <h2 id="about" className={h2}>
                About the report
              </h2>
              <p className="m-0 mt-4 text-lg leading-relaxed text-ink-soft md:text-xl">
                India has become the engine room for the world&apos;s leading retailers and consumer brands. This
                report maps who these global capability centres are, where they operate and what they deliver. It then
                goes inside the AI work they are doing: the technologies, the talent and the use cases that are
                reshaping retail and consumer businesses worldwide.
              </p>
              <h3 className="m-0 mt-10 text-base font-semibold text-ink">Who this report is for</h3>
              {/* Three columns once each is wide enough to hold its lines unbroken; stacked below that. */}
              <ul className="m-0 mt-4 grid list-none gap-x-10 gap-y-5 p-0 xl:grid-cols-3">
                {AUDIENCE.map((group) => (
                  <li key={group.who} className="border-t-2 border-ink pt-4 text-base leading-relaxed text-ink-soft">
                    <strong className="block font-semibold text-ink">{group.who}</strong>
                    {group.why}
                  </li>
                ))}
              </ul>
            </section>

          {/* What is inside: the report's chapters and sections */}
          <section aria-labelledby="contents">
            <h2 id="contents" className={h2}>
              What is inside
            </h2>
            <p className="m-0 mt-4 max-w-[70ch] text-base leading-relaxed text-ink-soft">
              Four chapters, from the landscape to the leaders.
            </p>
            {/*
              Each chapter opens and closes; the first starts open to show
              there is more inside. Closed chapters keep their sections in the
              HTML, so crawlers still read them. On phones the section
              descriptions drop out to keep an open chapter short.
            */}
            <div className="mt-8 border-b border-line-strong">
              {TOC.map((chapter, index) => (
                <details key={chapter.title} open={index === 0} className="group border-t border-line-strong">
                  <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] [&::-webkit-details-marker]:hidden">
                    <span className="text-2xl font-bold leading-none tracking-[-0.02em] text-primary tabular-nums">
                      0{chapter.number}
                    </span>
                    <div className="flex min-w-0 flex-col gap-1">
                      <h3 className="m-0 text-lg font-bold leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-primary md:text-xl">
                        {chapter.title}
                      </h3>
                      {chapter.summary ? (
                        <p className="m-0 max-w-[70ch] text-base leading-relaxed text-ink-soft">{chapter.summary}</p>
                      ) : null}
                    </div>
                    {/* A plus that turns into a minus while the chapter is open. */}
                    <span aria-hidden className="relative size-5 flex-none self-center text-ink">
                      <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 rounded-full bg-current" />
                      <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 rounded-full bg-current transition-transform duration-150 group-open:scale-y-0 motion-reduce:transition-none" />
                    </span>
                  </summary>
                  {chapter.sections ? (
                    <ul className="m-0 flex max-w-[52rem] list-none flex-col gap-y-3 p-0 pb-8 pl-14 sm:gap-y-5 sm:pl-[4.5rem]">
                      {chapter.sections.map((section) => (
                        <li key={section.number} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3">
                          <span className="text-sm font-semibold leading-6 text-ink-muted tabular-nums">
                            {section.number}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-base font-semibold leading-6 text-ink">{section.title}</span>
                            {section.body ? (
                              <span className="mt-1 hidden text-base leading-relaxed text-ink-soft sm:block">
                                {section.body}
                              </span>
                            ) : null}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Packages */}
      <section aria-labelledby="packages" className="px-4 pb-12 md:pb-16">
        <div className={column}>
          <h2 id="packages" className={`${h2} scroll-mt-8`}>
            Choose your package
          </h2>
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-5 gap-y-8 lg:grid-cols-3 lg:items-stretch">
            {PACKAGES.map((pack) => (
              <div
                key={pack.name}
                className={`relative flex min-w-0 flex-col rounded-xl p-6 md:p-7 ${
                  pack.popular ? "bg-neutral-900 text-white" : "border border-line-strong bg-white"
                }`}
              >
                {pack.popular ? (
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-sm font-semibold leading-none text-white">
                    Most popular
                  </span>
                ) : null}
                <h3 className={`m-0 text-lg font-semibold tracking-normal ${pack.popular ? "text-white" : "text-ink"}`}>
                  {pack.name}
                </h3>
                <p className={`m-0 mt-3 text-3xl font-bold leading-none tracking-[-0.02em] tabular-nums md:text-4xl ${pack.popular ? "text-white" : "text-ink"}`}>
                  {pack.priceFrom ? <span className="mr-2 text-sm font-semibold tracking-normal">From</span> : null}
                  {pack.price}
                </p>
                <p className={`m-0 mt-2 text-sm ${pack.popular ? "text-white/70" : "text-ink-muted"}`}>{pack.note}</p>
                <div className={`mt-6 border-t pt-5 ${pack.popular ? "border-white/20" : "border-line"}`}>
                  {pack.builds ? (
                    <p className={`m-0 mb-3 text-sm font-semibold ${pack.popular ? "text-white" : "text-ink"}`}>
                      {pack.builds}
                    </p>
                  ) : null}
                  <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {pack.items.map((item) => (
                      <li
                        key={item}
                        className={`flex gap-3 text-base leading-snug ${pack.popular ? "text-white/90" : "text-ink-soft"}`}
                      >
                        <RiCheckLine
                          aria-hidden
                          className={`mt-0.5 h-5 w-5 flex-none ${pack.popular ? "text-[hsl(33_100%_62%)]" : "text-primary"}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto pt-8">
                  <OrderButton
                    packageName={pack.name}
                    variant={pack.popular ? "orange" : "outline"}
                    className="w-full justify-center"
                  >
                    {pack.cta}
                  </OrderButton>
                </div>
              </div>
            ))}
          </div>
          <p className="m-0 mt-6 text-sm text-ink-muted">Prices in US dollars.</p>
        </div>
      </section>

      {/* How we did the research */}
      <section aria-labelledby="research" className="px-4 pb-12 md:pb-16">
        <div className={`${column} rounded-lg bg-surface-subtle p-6 md:p-10`}>
          <h2 id="research" className={h2}>
            How we did the research
          </h2>
          <p className="m-0 mt-4 text-base leading-relaxed text-ink-soft">
            Built on Research NXT&apos;s GCC intelligence, which tracks the India centres of global companies one
            centre at a time: where each centre is, when it opened and the services it delivers. For this report, our
            analysts reviewed the job postings on each retail and consumer centre&apos;s own careers pages to see what
            AI work is done in India, which tools are used and which roles are hired. Every finding traces back to a
            named centre and a source.
          </p>
        </div>
      </section>

      {/* Questions */}
      <section className="px-4 pb-12 md:pb-16">
        <div className={column}>
          <h2 className={h2}>Frequently asked questions</h2>
          <div className="mt-5">
            {FAQS.map((faq) => (
              <details key={faq.question} open={faq.open} className="group border-t border-line-strong py-4 last:border-b">
                <summary className="cursor-pointer list-none text-base font-semibold text-ink transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                  <span className="mr-3 inline-block text-primary transition-transform group-open:rotate-90 motion-reduce:transition-none">
                    ›
                  </span>
                  {faq.question}
                </summary>
                <p className="m-0 max-w-2xl pt-2 text-base leading-relaxed text-ink-soft">{faq.answer}</p>
              </details>
            ))}
          </div>

          {/* Closing call, as the foot of the brochure. */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t-2 border-ink pt-8 md:mt-16">
            <div>
              <p className="m-0 text-xl font-bold tracking-tight text-ink md:text-2xl">
                Order now and get the full report today
              </p>
              <a href={`mailto:${ORDER_EMAIL}`} className="mt-1 inline-block text-base text-ink-soft hover:text-primary">
                {ORDER_EMAIL}
              </a>
            </div>
            <a href="#packages" className={gcButtonClass({ size: "lg" })}>
              Order the report
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-surface-subtle px-4 py-5">
        <div className={`${column} flex flex-wrap justify-between gap-2 text-xs text-ink-muted`}>
          <span>&copy; 2026 Bamboo Reports, a Research NXT product. Pune, India</span>
          <span>
            <a href="https://bambooreports.com" className="text-ink hover:text-primary hover:underline">
              bambooreports.com
            </a>
            <span className="mx-2" aria-hidden>
              |
            </span>
            <a href="https://bambooreports.com/privacy-policy" className="text-ink hover:text-primary hover:underline">
              Privacy policy
            </a>
          </span>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pt-3 backdrop-blur-sm pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:hidden">
        <a href="#packages" className={gcButtonClass({ size: "lg", className: "w-full justify-center" })}>
          Order the report
          <RiArrowRightLine className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </div>
    </ReportOrderProvider>
  );
};

export default RetailConsumerGccAi2026;
