"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import logo from "@/assets/bamboo-logo.svg";
import { Button, TrailingArrow } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { SITE_EMAIL } from "@/config/nav";
import {
  PREVIEW_PDF,
  currentLead,
  previewReady,
  sendPreviewForm,
  sendReportRequest,
  track,
  type Lead,
} from "@/lib/threeMPreview";
import { cn } from "@/lib/utils";

const POLICY_URL = "https://www.researchnxt.com/policy/";
const BOOKING_URL = "https://cal.com/santosh-abraham-researchnxt-bambooreports/meeting-with-santosh";
const AI_REPORT_URL = "https://bambooreports.com/reports/ai-in-india-retail-consumer-gccs-2026";

const GROUPS = [
  {
    name: "IT services and cloud",
    opportunities: [
      "SAP application services for the Bengaluru Technology Center",
      "Integration and product master data",
      "Cloud platform engineering and database modernisation",
    ],
    signal: "In June, 3M advertised in Bengaluru for a senior DevOps engineer and a database lead.",
  },
  {
    name: "AI, data and analytics",
    opportunities: [
      "Generative AI for shared services",
      "Demand forecasting and consumer commerce analytics",
      "AI agent-assist for the Asia Pacific customer support desk",
    ],
    signal: "In August, 3M appointed a new creative agency for Scotch-Brite and its other consumer brands.",
  },
  {
    name: "Cybersecurity and networks",
    opportunities: ["Firewall operations, network automation and multi-cloud security"],
    signal: "In September, 3M advertised in Bengaluru for a network security senior manager.",
  },
  {
    name: "Business software",
    opportunities: [
      "Procurement intelligence",
      "Contracts, eDiscovery and patent search for the legal team",
      "Treasury, tax and audit technology",
      "Workday extensions and HR transformation",
    ],
    signal: "The Technology Center had 34 open roles. Nine were in procurement, and nine were in finance, tax and treasury.",
  },
  {
    name: "Engineering and manufacturing",
    opportunities: [
      "Electronics and data-centre materials",
      "Automotive validation testing and quality engineering",
      "Plant digitalisation and vision inspection",
      "Contract manufacturing for 3M India",
    ],
    signal: "In March, 3M advertised for a process engineer in Pune, its largest plant in India. The work includes automation.",
  },
  {
    name: "Hiring and channel management",
    opportunities: [
      "Recruitment for the Technology Center and the plants",
      "Distribution, commission reporting and channel partners",
    ],
    signal: "3M had 109 open roles in India, and 68 of them were in Bengaluru.",
  },
];

const CENTRES: [string, number][] = [
  ["Bengaluru Technology Center", 11],
  ["Bengaluru R&D centre", 9],
  ["Bengaluru plant", 6],
  ["Pune plant", 5],
  ["Chennai sales office", 3],
  ["Ahmedabad plant", 2],
  ["Gurugram R&D centre", 1],
];
const MOST_OPPORTUNITIES = CENTRES[0][1];

const AI_SERIES = [
  ["Retail and consumer", "Ready"],
  ["Banking and financial services", "Coming next"],
  ["Healthcare", "To follow"],
  ["Industrial", "To follow"],
  ["AI in GCCs, all industries", "January 2027"],
];

type SendStatus = "idle" | "sending" | "sent" | "failed";

const textLink = "font-semibold text-primary hover:text-primary-hover hover:underline";
const hairline = "border-primary/20";

/** The white panel the site's report pages keep their forms in. */
const Panel = ({ title, children }: { title?: string; children: ReactNode }) => (
  <div className={cn("rounded-lg border bg-background p-5 sm:p-7", hairline)}>
    <div className="mb-5 h-1 w-14 rounded-full bg-accent" aria-hidden />
    {title ? <h2 className="mb-5 text-title font-display-soft text-ink">{title}</h2> : null}
    {children}
  </div>
);

/** A required text field; the pattern turns away answers that are only spaces. */
const TextField = ({
  label,
  ...props
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  id?: string;
}) => (
  <label className="flex min-w-0 flex-col gap-2 text-sm font-semibold text-ink">
    {label}
    <input
      required
      pattern=".*\S.*"
      className="min-h-12 w-full rounded-md border border-line-strong bg-white px-4 py-3 text-base font-normal text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      {...props}
    />
  </label>
);

const SendError = () => (
  <p role="alert" className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-ink">
    We couldn&apos;t send this. Please try again, or write to{" "}
    <a href={`mailto:${SITE_EMAIL}`} className={textLink}>
      {SITE_EMAIL}
    </a>
    .
  </p>
);

const SubmitButton = ({ sending, children }: { sending: boolean; children: ReactNode }) => (
  <Button type="submit" size="lg" className="mt-1 w-full" disabled={sending}>
    {sending ? "Sending…" : children}
  </Button>
);

const read = (form: HTMLFormElement, name: string) => String(new FormData(form).get(name) ?? "").trim();

const PreviewForm = ({ onSent }: { onSent: (lead: Lead) => void }) => {
  const [status, setStatus] = useState<SendStatus>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const visitor = {
      name: read(form, "name"),
      email: read(form, "email"),
      company: read(form, "company"),
      jobTitle: read(form, "jobTitle"),
    };
    setStatus("sending");
    try {
      await sendPreviewForm(visitor);
      onSent(visitor);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <Panel title="Read the 3M preview">
      <form id="preview-form" onSubmit={onSubmit} className="flex flex-col gap-4">
        <TextField label="Name" name="name" id="preview-name" autoComplete="name" />
        <TextField label="Work email" name="email" type="email" autoComplete="email" />
        <TextField label="Company" name="company" autoComplete="organization" />
        <TextField label="Job title" name="jobTitle" autoComplete="organization-title" />
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-normal text-ink-soft">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[hsl(var(--primary))]"
          />
          <span>
            I agree that Research NXT may contact me. See the{" "}
            <a href={POLICY_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
              privacy policy
            </a>
            .
          </span>
        </label>
        {status === "failed" ? <SendError /> : null}
        <SubmitButton sending={status === "sending"}>Read the 3M preview</SubmitButton>
      </form>
    </Panel>
  );
};

const RequestForm = ({ lead }: { lead: Lead }) => {
  const [status, setStatus] = useState<SendStatus>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const targets = read(event.currentTarget, "targets");
    setStatus("sending");
    try {
      await sendReportRequest(lead, targets);
      track(lead, "Full report requested", targets);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <Panel>
      {status === "sent" ? (
        <p role="status" className="text-lg leading-relaxed text-ink">
          Thank you. Santosh will get back to you. If you would like to talk first,{" "}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={textLink}>
            pick a time here
          </a>
          .
        </p>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <TextField label="Two or three GCCs on your 2027 target list" name="targets" />
          {status === "failed" ? <SendError /> : null}
          <SubmitButton sending={status === "sending"}>Request the full report</SubmitButton>
        </form>
      )}
    </Panel>
  );
};

/** Opens the preview PDF in a new tab, once the approved file is in place. */
const PreviewButton = ({ lead }: { lead: Lead }) => {
  const [asked, setAsked] = useState(false);
  const label = (
    <>
      Read the 3M preview
      <TrailingArrow />
    </>
  );

  return (
    <div className="flex flex-col items-start gap-3">
      {previewReady ? (
        <Button asChild size="lg" className="group w-full sm:w-auto">
          <a href={PREVIEW_PDF} target="_blank" rel="noopener" onClick={() => track(lead, "Preview opened")}>
            {label}
          </a>
        </Button>
      ) : (
        <>
          <Button size="lg" className="group w-full sm:w-auto" onClick={() => setAsked(true)}>
            {label}
          </Button>
          <p role="status" className="text-sm text-ink-soft empty:hidden">
            {asked ? "The preview will be available here shortly." : null}
          </p>
        </>
      )}
    </div>
  );
};

/** The preview's cover, after the report's own: the logo, and a target with 3M's centres around it. */
const Cover = () => (
  <div
    aria-hidden="true"
    className="relative mx-auto flex aspect-[4/3] w-full max-w-lg flex-col justify-between overflow-hidden rounded-md bg-white p-6 shadow-[0_18px_40px_rgba(12,14,18,0.18)] sm:p-8"
  >
    <svg viewBox="0 0 200 200" fill="none" className="absolute -right-[14%] top-1/2 h-[92%] -translate-y-1/2">
      <g className="stroke-line-strong" strokeWidth="0.7">
        <circle cx="100" cy="100" r="30" />
        <circle cx="100" cy="100" r="56" />
        <circle cx="100" cy="100" r="82" />
        <path d="M100 6v188M6 100h188" strokeDasharray="1 3" />
      </g>
      <circle cx="100" cy="100" r="8" className="fill-white stroke-primary" />
      <path d="m100 96 4 4-4 4-4-4z" className="fill-primary" />
      <g className="fill-white stroke-ink" strokeWidth="0.9">
        <circle cx="44" cy="100" r="2.6" />
        <circle cx="115" cy="74" r="2.6" />
        <circle cx="128" cy="177" r="2.6" />
        <circle cx="60" cy="28.4" r="2.6" />
      </g>
      <circle cx="60" cy="139.6" r="12" className="stroke-accent" strokeWidth="0.7" strokeDasharray="2 2" />
      <g className="fill-accent stroke-ink" strokeWidth="0.7">
        <circle cx="57" cy="138" r="2.8" />
        <circle cx="62.5" cy="136" r="2.8" />
        <circle cx="60.5" cy="142.5" r="2.8" />
      </g>
    </svg>
    <img src={logo.src} alt="" width={logo.width} height={logo.height} className="relative h-9 w-auto self-start sm:h-10" />
    <div className="relative max-w-[55%]">
      <p className="text-figure-lg font-display text-primary">17</p>
      <p className="mt-1 text-title font-display-soft text-ink">opportunities at 3M in India</p>
    </div>
    <p className="relative text-sm leading-normal text-ink-muted">
      GCC Intelligence preview
      <br />
      Bamboo Reports
    </p>
  </div>
);

const Hero = ({ lead, onSent }: { lead: Lead | null; onSent: (lead: Lead) => void }) => (
  <Container>
    <div className="grid items-center gap-10 motion-safe:animate-rise-in lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
      <div className="flex min-w-0 flex-col gap-7">
        <SectionHeading
          as="h1"
          size="display-sm"
          eyebrow={lead ? "A holiday gift from Bamboo Reports" : "GCC Intelligence from Bamboo Reports"}
          title={
            <>
              17 opportunities for vendors at <span className="text-primary">3M&apos;s India centres</span>
            </>
          }
          lede={
            <div className="flex max-w-[56ch] flex-col gap-3">
              <p className="text-lg">
                {lead
                  ? "This is a preview of our GCC Intelligence report on 3M. These reports help sales teams decide which companies to go after and what to pitch to them."
                  : "Our GCC Intelligence reports help sales teams decide which companies to go after and what to pitch to them. Here is a free preview of the one on 3M."}
              </p>
              <p className="text-lg">
                We track 2,400+ companies and their 6,100+ centres in India, and we update the data every week.
              </p>
            </div>
          }
        />
        {lead ? <PreviewButton lead={lead} /> : null}
        <p className="text-sm text-ink-muted">3M data as of 23 September 2026</p>
      </div>
      {lead ? <Cover /> : <PreviewForm onSent={onSent} />}
    </div>
  </Container>
);

const GroupPicker = ({ lead }: { lead: Lead | null }) => {
  const [chosen, setChosen] = useState(GROUPS[0]);

  return (
    <Section spacing="tight">
      <Container>
        <SectionHeading title="What does your company sell?" lede="Pick one to see the opportunities at 3M that fit it." />
        <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="What your company sells">
          {GROUPS.map((group) => (
            <Button
              key={group.name}
              variant={group === chosen ? "default" : "outline"}
              aria-pressed={group === chosen}
              onClick={() => {
                setChosen(group);
                if (lead) track(lead, "Group chosen", group.name);
              }}
            >
              {group.name}
            </Button>
          ))}
        </div>
        {/* Keyed by group, so the list animates in on every change. */}
        <div
          key={chosen.name}
          className="mt-9 grid items-start gap-8 motion-safe:animate-rise-in lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-16"
        >
          <ul className="border-t-2 border-primary">
            {chosen.opportunities.map((opportunity) => (
              <li key={opportunity} className="border-b border-line py-5 text-title font-semibold text-ink">
                {opportunity}
              </li>
            ))}
          </ul>
          <div className="rounded-lg bg-primary-soft p-6">
            <p className="font-semibold text-primary">A signal we picked up</p>
            <p className="mt-2 text-ink">{chosen.signal}</p>
          </div>
        </div>
        <p className="mt-8 max-w-[60ch] text-ink-soft">
          For each opportunity, the full report gives the service to pitch, the centre to target and the roles to approach.
        </p>
      </Container>
    </Section>
  );
};

/** 3M's centres by how many of the opportunities involve them. */
const Centres = () => (
  <Section surface="subtle" spacing="tight" bordered>
    <Container>
      <SectionHeading
        title="Most of the work is in Bengaluru"
        lede="Opportunities at each 3M centre. One opportunity can involve several centres."
      />
      <ul className="mt-9 flex flex-col gap-4">
        {CENTRES.map(([name, count], index) => (
          <li
            key={name}
            className="grid grid-cols-[minmax(0,1fr)_2rem] items-center gap-x-4 gap-y-1 sm:grid-cols-[15rem_minmax(0,1fr)_2rem]"
          >
            <span className="col-span-2 font-semibold text-ink sm:col-span-1">{name}</span>
            <span aria-hidden="true">
              <span
                className={cn("block h-6 rounded-r-md", index === 0 ? "bg-accent" : "bg-primary")}
                style={{ width: `${(count / MOST_OPPORTUNITIES) * 100}%` }}
              />
            </span>
            <span className="font-figure text-right text-lg font-bold text-ink">{count}</span>
          </li>
        ))}
      </ul>
    </Container>
  </Section>
);

/** What the AI report found, as a figure with a bar. */
const Finding = ({ value, text, main = false }: { value: string; text: string; main?: boolean }) => (
  <div>
    <p className={cn("text-figure-lg font-display", main ? "text-accent-deep" : "text-primary")}>{value}</p>
    <div aria-hidden="true" className="mt-3 h-2 overflow-hidden rounded-full bg-surface-muted">
      <div className={cn("h-full rounded-full", main ? "bg-accent" : "bg-primary")} style={{ width: value }} />
    </div>
    <p className="mt-3 text-ink-soft">{text}</p>
  </div>
);

const AiSeries = () => (
  <Section spacing="tight" bordered>
    <Container>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            title="How are GCCs in India using AI?"
            lede="We have started a series of reports on this, one industry at a time. Retail and consumer companies came first. Each report covers what the centres use AI for, which tools and vendors they work with, and who is ahead."
          />
          <a
            href={AI_REPORT_URL}
            target="_blank"
            rel="noopener"
            className={cn("group mt-5 inline-flex items-center gap-2 py-2", textLink)}
          >
            See the retail and consumer report
            <TrailingArrow />
          </a>
        </div>
        <div className="flex flex-col gap-8">
          <Finding value="62%" text="of retail and consumer capability centres are working on AI" main />
          <Finding value="35%" text="have it running live" />
        </div>
      </div>

      {/* A line down the side on phones, across the top on desktop. */}
      <ol className="mt-14 grid lg:grid-cols-5">
        {AI_SERIES.map(([industry, status], index) => {
          const ready = index === 0;
          return (
            <li
              key={industry}
              className={cn(
                "relative border-l-2 pb-7 pl-6 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-4 lg:pt-6",
                ready ? "border-accent" : "border-line-strong",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[9px] top-1 size-4 rounded-full border-2 lg:-top-[9px] lg:left-0",
                  ready ? "border-accent bg-accent" : "border-primary bg-white",
                )}
              />
              <p className="font-semibold leading-snug text-ink">{industry}</p>
              <p className={cn("mt-1 text-sm", ready ? "font-semibold text-accent-deep" : "text-ink-muted")}>{status}</p>
            </li>
          );
        })}
      </ol>
    </Container>
  </Section>
);

const AccountReports = () => (
  <Section surface="subtle" spacing="tight" bordered>
    <Container>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <SectionHeading
          title="We can do this for the GCCs you want to win"
          lede="With any of these reports, we can add account reports on 10 to 20 companies where we see signals of an opportunity for your services."
        />
        <ul className="border-t-2 border-primary">
          {["New hiring", "A new project", "A change of vendor"].map((signal) => (
            <li key={signal} className="border-b border-line py-5 text-title font-semibold text-ink">
              {signal}
            </li>
          ))}
        </ul>
      </div>
    </Container>
  </Section>
);

const focusForm = () => {
  document.getElementById("preview-form")?.scrollIntoView({ block: "center" });
  document.getElementById("preview-name")?.focus({ preventScroll: true });
};

/** The closing band: the full report for leads, the way back to the form for everyone else. */
const Closing = ({ lead }: { lead: Lead | null }) => (
  <Section spacing="tight" className="hero-wash border-t border-line">
    <Container>
      {lead ? (
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            title="Want the full 3M report?"
            lede={
              <div className="flex flex-col gap-3">
                <p className="text-lg">It covers all 17 opportunities in detail. The preview covers three.</p>
                <p className="text-lg">
                  Tell us which GCCs are on your target list for 2027 too, and Santosh Abraham will share what our data shows
                  on each of them.
                </p>
              </div>
            }
          />
          <RequestForm lead={lead} />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-7">
          <SectionHeading
            align="center"
            title="Find the 3M opportunities that fit you"
            lede="The preview is free and has 14 pages."
          />
          <Button size="lg" className="w-full sm:w-auto" onClick={focusForm}>
            Read the 3M preview
          </Button>
        </div>
      )}
    </Container>
  </Section>
);

/**
 * The landing page for the 3M preview, reached only by its link. Leads with
 * a personal link (?src=s01 to s31) see the page at once; anyone else fills
 * in the form first. Like the report pages, it has the logo but no menu.
 */
const ThreeMPreview = () => {
  // undefined until the browser has read the link, as the HTML is prerendered.
  const [lead, setLead] = useState<Lead | null | undefined>(undefined);
  const openLogged = useRef(false);

  useEffect(() => setLead(currentLead()), []);

  useEffect(() => {
    if (!lead || openLogged.current) return;
    openLogged.current = true;
    track(lead, "Page opened");
  }, [lead]);

  const onSent = (visitor: Lead) => {
    setLead(visitor);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="flex h-1" aria-hidden>
        <div className="w-2/3 bg-primary" />
        <div className="w-1/3 bg-accent" />
      </div>
      <header className="border-b border-line bg-background">
        <Container className="flex items-center py-4">
          <Link
            href="/"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <img
              src={logo.src}
              alt="Bamboo Reports home"
              width={logo.width}
              height={logo.height}
              className="h-10 w-auto md:h-12"
            />
          </Link>
        </Container>
      </header>

      <main>
        <Section spacing="tight" className="hero-wash min-h-[36rem] border-b border-line">
          {lead === undefined ? null : <Hero lead={lead} onSent={onSent} />}
        </Section>
        <GroupPicker lead={lead ?? null} />
        <Centres />
        <AiSeries />
        <AccountReports />
        {lead === undefined ? null : <Closing lead={lead} />}
      </main>

      <footer className="border-t border-line bg-surface-subtle py-6 text-sm text-ink-muted">
        <Container className="flex flex-wrap justify-between gap-2">
          <span>© 2026 Bamboo Reports, a Research NXT product. All rights reserved.</span>
          <a
            href={POLICY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-ink"
          >
            Privacy policy
          </a>
        </Container>
      </footer>
    </div>
  );
};

export default ThreeMPreview;
