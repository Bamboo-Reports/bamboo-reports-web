"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import {
  PREVIEW_PDF,
  currentLead,
  previewReady,
  sendPreviewForm,
  sendReportRequest,
  track,
  type Lead,
} from "@/lib/threeMPreview";
import { SITE_EMAIL } from "@/config/nav";
import styles from "./ThreeMPreview.module.css";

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

/** A required text field; the pattern turns away answers that are only spaces. */
const TextField = ({ label, ...props }: { label: string; name: string; type?: string; autoComplete?: string; id?: string }) => (
  <label>
    {label}
    <input required pattern=".*\S.*" {...props} />
  </label>
);

const SendError = () => (
  <p role="alert" className={styles.error}>
    We couldn&apos;t send this. Please try again, or write to <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
  </p>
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
    <form id="preview-form" onSubmit={onSubmit} className={`${styles.in} ${styles.in2}`}>
      <h2>Read the 3M preview</h2>
      <TextField label="Name" name="name" id="preview-name" autoComplete="name" />
      <TextField label="Work email" name="email" type="email" autoComplete="email" />
      <TextField label="Company" name="company" autoComplete="organization" />
      <TextField label="Job title" name="jobTitle" autoComplete="organization-title" />
      <label className={styles.ck}>
        <input type="checkbox" name="consent" required />
        <span>
          I agree that Research NXT may contact me. See the{" "}
          <a href={POLICY_URL} target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>
          .
        </span>
      </label>
      {status === "failed" ? <SendError /> : null}
      <button className={styles.btn} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Read the 3M preview"}
      </button>
    </form>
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

  if (status === "sent") {
    return (
      <div role="status" className={styles.thanks}>
        Thank you. Santosh will get back to you. If you would like to talk first,{" "}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          pick a time here
        </a>
        .
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <TextField label="Two or three GCCs on your 2027 target list" name="targets" />
      {status === "failed" ? <SendError /> : null}
      <button className={styles.btn} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request the full report"}
      </button>
    </form>
  );
};

/** Opens the preview PDF in a new tab, once the approved file is in place. */
const PreviewButton = ({ lead }: { lead: Lead }) => {
  const [asked, setAsked] = useState(false);

  if (previewReady) {
    return (
      <p className={styles.open}>
        <a href={PREVIEW_PDF} target="_blank" rel="noopener" className={styles.go} onClick={() => track(lead, "Preview opened")}>
          Read the 3M preview
        </a>
      </p>
    );
  }
  return (
    <>
      <p className={styles.open}>
        <button type="button" className={styles.go} onClick={() => setAsked(true)}>
          Read the 3M preview
        </button>
      </p>
      <p role="status" className={styles.soon}>
        {asked ? "The preview will be available here shortly." : null}
      </p>
    </>
  );
};

const Hero = ({ lead, onSent }: { lead: Lead | null; onSent: (lead: Lead) => void }) => (
  <div className={styles.hero}>
    <div className={styles.w}>
      <div className={styles.in}>
        <p className={styles.tag}>{lead ? "A holiday gift from Bamboo Reports" : "GCC Intelligence from Bamboo Reports"}</p>
        <h1>17 opportunities for vendors at 3M&apos;s India centres</h1>
        <p className={styles.lead}>
          {lead
            ? "This is a preview of our GCC Intelligence report on 3M. These reports help sales teams decide which companies to go after and what to pitch to them."
            : "Our GCC Intelligence reports help sales teams decide which companies to go after and what to pitch to them. Here is a free preview of the one on 3M."}
        </p>
        <p className={styles.lead}>
          We track 2,400+ companies and their 6,100+ centres in India, and we update the data every week.
        </p>
        {lead ? <PreviewButton lead={lead} /> : null}
        <small>3M data as of 23 September 2026</small>
      </div>
      {lead ? (
        <div className={`${styles.cover} ${styles.in} ${styles.in2}`} aria-hidden="true">
          <div>
            <b>17</b>
            <strong>opportunities at 3M in India</strong>
          </div>
          <span>
            GCC Intelligence preview
            <br />
            Bamboo Reports
          </span>
        </div>
      ) : (
        <PreviewForm onSent={onSent} />
      )}
    </div>
  </div>
);

const GroupPicker = ({ lead }: { lead: Lead | null }) => {
  const [chosen, setChosen] = useState(GROUPS[0]);

  return (
    <section>
      <div className={styles.w}>
        <h2>What does your company sell?</h2>
        <p className={styles.lead}>Pick one to see the opportunities at 3M that fit it.</p>
        <div className={styles.pick} role="group" aria-label="What your company sells">
          {GROUPS.map((group) => (
            <button
              key={group.name}
              type="button"
              aria-pressed={group === chosen}
              onClick={() => {
                setChosen(group);
                if (lead) track(lead, "Group chosen", group.name);
              }}
            >
              {group.name}
            </button>
          ))}
        </div>
        {/* Keyed by group, so the list animates in on every change. */}
        <div key={chosen.name} className={styles.pane}>
          <ul>
            {chosen.opportunities.map((opportunity) => (
              <li key={opportunity}>{opportunity}</li>
            ))}
          </ul>
          <div className={styles.sig}>
            <strong>A signal we picked up</strong>
            {chosen.signal}
          </div>
        </div>
        <p className={`${styles.lead} ${styles.after}`}>
          For each opportunity, the full report gives the service to pitch, the centre to target and the roles to approach.
        </p>
      </div>
    </section>
  );
};

/** What the AI report found, as a figure with a bar. */
const Finding = ({ value, text, main = false }: { value: string; text: string; main?: boolean }) => (
  <div className={main ? styles.a : undefined} style={{ "--v": value } as CSSProperties}>
    <b>{value}</b>
    <i />
    <span>{text}</span>
  </div>
);

const focusForm = () => {
  document.getElementById("preview-form")?.scrollIntoView({ block: "center" });
  document.getElementById("preview-name")?.focus({ preventScroll: true });
};

/**
 * The landing page for the 3M preview, reached only by its link. Leads with
 * a personal link (?src=s01 to s31) see the page at once; anyone else fills
 * in the form first. It carries its own design, not the site's header,
 * footer or menu.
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
    <div className={styles.page}>
      <header>
        <div className={styles.w}>
          <span className={styles.logo}>Bamboo Reports</span>
        </div>
      </header>
      <main>
        {lead === undefined ? <div className={`${styles.hero} ${styles.waiting}`} /> : <Hero lead={lead} onSent={onSent} />}

        <GroupPicker lead={lead ?? null} />

        <section className={styles.places}>
          <div className={styles.w}>
            <h2>Most of the work is in Bengaluru</h2>
            <p className={styles.lead}>Opportunities at each 3M centre. One opportunity can involve several centres.</p>
            <div className={styles.bars}>
              {CENTRES.map(([name, count]) => (
                <div key={name} className={styles.bar}>
                  <span>{name}</span>
                  <span>
                    <i style={{ width: `${(count / MOST_OPPORTUNITIES) * 100}%` }} />
                  </span>
                  <b>{count}</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.dark}>
          <div className={styles.w}>
            <div className={styles.two}>
              <div>
                <h2>How are GCCs in India using AI?</h2>
                <p className={styles.lead}>
                  We have started a series of reports on this, one industry at a time. Retail and consumer companies came
                  first. Each report covers what the centres use AI for, which tools and vendors they work with, and who is
                  ahead.
                </p>
                <a className={styles.txt} href={AI_REPORT_URL} target="_blank" rel="noopener">
                  See the retail and consumer report
                </a>
              </div>
              <div className={styles.find}>
                <Finding value="62%" text="of retail and consumer capability centres are working on AI" main />
                <Finding value="35%" text="have it running live" />
              </div>
            </div>
            <ol className={styles.road}>
              {AI_SERIES.map(([industry, status], index) => (
                <li key={industry} className={index === 0 ? styles.on : undefined}>
                  <strong>{industry}</strong>
                  <span>{status}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section>
          <div className={`${styles.w} ${styles.two}`}>
            <div>
              <h2>We can do this for the GCCs you want to win</h2>
              <p className={styles.lead}>
                With any of these reports, we can add account reports on 10 to 20 companies where we see signals of an
                opportunity for your services.
              </p>
            </div>
            <p className={styles.sigs}>
              <span>New hiring</span>
              <span>A new project</span>
              <span>A change of vendor</span>
            </p>
          </div>
        </section>

        {lead ? (
          <section className={styles.last}>
            <div className={`${styles.w} ${styles.two}`}>
              <div>
                <h2>Want the full 3M report?</h2>
                <p className={styles.lead}>It covers all 17 opportunities in detail. The preview covers three.</p>
                <p className={styles.lead}>
                  Tell us which GCCs are on your target list for 2027 too, and Santosh Abraham will share what our data shows
                  on each of them.
                </p>
              </div>
              <RequestForm lead={lead} />
            </div>
          </section>
        ) : lead === null ? (
          <section className={styles.last}>
            <div className={`${styles.w} ${styles.end}`}>
              <h2>Find the 3M opportunities that fit you</h2>
              <p className={styles.lead}>The preview is free and has 14 pages.</p>
              <button type="button" className={styles.go} onClick={focusForm}>
                Read the 3M preview
              </button>
            </div>
          </section>
        ) : null}
      </main>
      <footer>
        <div className={styles.w}>
          © 2026 Bamboo Reports, a Research NXT product. All rights reserved.{" "}
          <a href={POLICY_URL} target="_blank" rel="noopener noreferrer">
            Privacy policy
          </a>
        </div>
      </footer>
    </div>
  );
};

export default ThreeMPreview;
