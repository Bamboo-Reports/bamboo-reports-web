/**
 * Settings for the 3M preview page (/3m-preview): who the visitor is, where
 * its two forms go, and the activity log. Everything lands in Jotform, so the
 * page needs no server of its own.
 */
import { submitToJotform } from "@/lib/jotformSubmit";

/** Where the preview PDF is served from: public/previews/. */
export const PREVIEW_PDF = "/previews/3m-gcc-intelligence-preview.pdf";

/**
 * Turn on once the approved 14-page preview is committed at PREVIEW_PDF.
 * Until then the live page says the preview is on its way. Local development
 * always opens the file, so the button can be checked with a sample.
 */
const PREVIEW_APPROVED = false;
export const previewReady = PREVIEW_APPROVED || process.env.NODE_ENV === "development";

// Field names are read from the hosted Jotform forms.
/** BR - 3M Preview (Form) */
const PREVIEW_FORM = {
  id: "263558535314057",
  name: "q2_q2_textbox0",
  email: "q3_q3_email1",
  company: "q4_q4_textbox2",
  jobTitle: "q5_q5_textbox3",
  consent: "q6_q6_checkbox4[]",
  consentValue: "I agree that Research NXT may contact me.",
};
/** BR - 3M Full Report (Request): emails Santosh on every entry. */
const REQUEST_FORM = {
  id: "263559277264065",
  targets: "q2_q2_textbox0",
  lead: "q3_q3_textbox1",
  email: "q4_q4_textbox2",
  company: "q5_q5_textbox3",
  jobTitle: "q6_q6_textbox4",
};
/** BR - 3M Page (Tracking): the activity log, one entry per event. */
const TRACKING_FORM = {
  id: "263559253306056",
  lead: "q2_q2_textbox0",
  event: "q3_q3_textbox1",
  detail: "q4_q4_textbox2",
  time: "q5_q5_textbox3",
  email: "q6_q6_textbox4",
};

export type Visitor = { name: string; email: string; company: string; jobTitle: string };
/** A shortlisted lead known by link code, or a visitor who filled in the form. */
export type Lead = { code: string } | Visitor;

const leadLabel = (lead: Lead) => ("code" in lead ? lead.code : lead.name);
const leadDetails = (lead: Lead) =>
  "code" in lead
    ? { email: "", company: "", jobTitle: "" }
    : { email: lead.email, company: lead.company, jobTitle: lead.jobTitle };

/** Codes s01 to s31, as in the lead sheet. */
const LEAD_CODE = /^s(0[1-9]|[12]\d|3[01])$/;
const VISITOR_KEY = "3m-preview-visitor";

/** The lead behind this visit, or null if they still need to fill in the form. */
export const currentLead = (): Lead | null => {
  const code = new URLSearchParams(window.location.search).get("src")?.trim().toLowerCase() ?? "";
  if (LEAD_CODE.test(code)) return { code };
  try {
    // Kept for the tab, so a refresh does not ask for the form again.
    const saved = window.sessionStorage.getItem(VISITOR_KEY);
    return saved ? (JSON.parse(saved) as Visitor) : null;
  } catch {
    return null;
  }
};

export const sendPreviewForm = async (visitor: Visitor) => {
  await submitToJotform(PREVIEW_FORM.id, {
    [PREVIEW_FORM.name]: visitor.name,
    [PREVIEW_FORM.email]: visitor.email,
    [PREVIEW_FORM.company]: visitor.company,
    [PREVIEW_FORM.jobTitle]: visitor.jobTitle,
    [PREVIEW_FORM.consent]: PREVIEW_FORM.consentValue,
  });
  try {
    window.sessionStorage.setItem(VISITOR_KEY, JSON.stringify(visitor));
  } catch {
    // Storage can be blocked; the visit still works until a refresh.
  }
};

/**
 * `contact` is who is asking on a personal link. The link may have been
 * forwarded, so the code alone doesn't say who to reply to.
 */
export const sendReportRequest = (lead: Lead, targets: string, contact?: { name: string; email: string }) => {
  const { email, company, jobTitle } = leadDetails(lead);
  return submitToJotform(REQUEST_FORM.id, {
    [REQUEST_FORM.targets]: targets,
    [REQUEST_FORM.lead]: contact ? `${contact.name} (${leadLabel(lead)})` : leadLabel(lead),
    [REQUEST_FORM.email]: contact?.email ?? email,
    [REQUEST_FORM.company]: company,
    [REQUEST_FORM.jobTitle]: jobTitle,
  });
};

export type TrackedEvent = "Page opened" | "Preview opened" | "Group chosen" | "Full report requested";

/** "2026-12-23 13:05:09", in India time. */
const indiaTime = () => new Date().toLocaleString("sv-SE", { timeZone: "Asia/Kolkata" });

/**
 * Adds one entry to the activity log. The reply can't be read across sites
 * and isn't needed; keepalive lets the entry go out even if the tab closes.
 * A failed entry must never get in the visitor's way.
 */
export const track = (lead: Lead, event: TrackedEvent, detail = "") => {
  const body = new URLSearchParams({
    formID: TRACKING_FORM.id,
    simple_spc: `${TRACKING_FORM.id}-${TRACKING_FORM.id}`,
    website: "",
    submitSource: "form",
    submitDate: String(Date.now()),
    [TRACKING_FORM.lead]: leadLabel(lead),
    [TRACKING_FORM.event]: event,
    [TRACKING_FORM.detail]: detail,
    [TRACKING_FORM.time]: indiaTime(),
    [TRACKING_FORM.email]: leadDetails(lead).email,
  });
  fetch(`https://submit.jotform.com/submit/${TRACKING_FORM.id}`, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    body,
  }).catch(() => {});
};
