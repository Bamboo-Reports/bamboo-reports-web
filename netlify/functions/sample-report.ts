import { randomUUID } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";

// Serves a report's free sample with every page stamped for the person
// viewing it: their IP address, rough location, the time and a view ID. The
// clean PDFs live in samples/ (bundled with this function through
// netlify.toml), never in public/, so the only copy anyone can get is a
// stamped one. The page shows it in a viewer with no download or print
// buttons; the stamp is what makes a copy that still gets out traceable.
//
// Each view is logged to the function log with the same view ID, so a leaked
// copy can be matched to the request that made it.

// The reports with a sample, by the ?report= value the page sends. Only these
// files can be served.
const SAMPLES: Record<string, { file: string; title: string }> = {
  "gcc-account-intelligence": {
    file: "gcc-account-intelligence-sample.pdf",
    title: "GCC Account Intelligence Report (sample)",
  },
};

/** The parts of Netlify's function context used here. */
type NetlifyContext = {
  ip?: string;
  geo?: { city?: string; country?: { code?: string; name?: string } };
};

// The bundled function does not sit where it does in the repo, so look for
// samples/ from the working directory and from each folder above this file.
const findSample = (file: string) => {
  const starts = [process.cwd(), dirname(fileURLToPath(import.meta.url))];
  for (const start of starts) {
    let dir = resolve(start);
    for (let depth = 0; depth < 8; depth += 1) {
      const candidate = join(dir, "samples", file);
      if (existsSync(candidate)) return candidate;
      const parent = dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  }
  return null;
};

const cleanBytes = new Map<string, Uint8Array>();

const loadSample = async (file: string) => {
  const cached = cleanBytes.get(file);
  if (cached) return cached;
  const path = findSample(file);
  if (!path) return null;
  const bytes = new Uint8Array(await readFile(path));
  cleanBytes.set(file, bytes);
  return bytes;
};

// Helvetica in a PDF only covers Latin-1, so drop accents and anything else
// it cannot draw (a city name, say) rather than fail the whole request.
const printable = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[^\x20-\x7E]/g, "")
    .trim();

// The site sits behind Cloudflare, so Netlify sees Cloudflare's address;
// Cloudflare passes the visitor's own in cf-connecting-ip.
const viewerDetails = (req: Request, context: NetlifyContext) => {
  const headers = req.headers;
  const ip =
    headers.get("cf-connecting-ip") ?? headers.get("x-nf-client-connection-ip") ?? context.ip ?? "unknown";
  const behindCloudflare = headers.has("cf-connecting-ip");
  const city = behindCloudflare ? headers.get("cf-ipcity") : context.geo?.city;
  const country = behindCloudflare ? headers.get("cf-ipcountry") : context.geo?.country?.code;
  const location = [city, country].filter(Boolean).join(", ");
  const time = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";
  const viewId = randomUUID().slice(0, 8).toUpperCase();
  // Testing on this machine shows "localhost" rather than ::1 or 127.0.0.1.
  const isLocal = ["::1", "127.0.0.1", "::ffff:127.0.0.1"].includes(ip);
  return { ip: isLocal ? "localhost" : printable(ip), location: printable(location), time, viewId };
};

const stamp = async (clean: Uint8Array, title: string, viewer: ReturnType<typeof viewerDetails>) => {
  const doc = await PDFDocument.load(clean);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const tile = `SAMPLE \u00b7 IP ${viewer.ip} \u00b7 VIEW ${viewer.viewId}`;
  const footer = [
    "Bamboo Reports sample, for viewing only",
    `Viewed from ${viewer.ip}${viewer.location ? ` (${viewer.location})` : ""}`,
    viewer.time,
    `View ${viewer.viewId}`,
  ].join("   |   ");

  for (const page of doc.getPages()) {
    const box = page.getMediaBox();
    const { x: left, y: bottom, width, height } = box;

    // A faint diagonal grid of the viewer's details across the whole page.
    const size = Math.max(10, Math.round(Math.min(width, height) / 40));
    const tileWidth = bold.widthOfTextAtSize(tile, size);
    const stepX = tileWidth + size * 4;
    const stepY = size * 9;
    for (let y = bottom - height; y < bottom + height * 1.5; y += stepY) {
      for (let x = left - width; x < left + width * 1.5; x += stepX) {
        page.drawText(tile, {
          x,
          y,
          size,
          font: bold,
          color: rgb(0.45, 0.47, 0.5),
          opacity: 0.12,
          rotate: degrees(30),
        });
      }
    }

    // A strip with the full details, added below the page so it covers none
    // of the report.
    const footerSize = Math.max(7, Math.round(height / 85));
    const band = footerSize * 2.6;
    page.setMediaBox(left, bottom - band, width, height + band);
    page.setCropBox(left, bottom - band, width, height + band);
    page.drawRectangle({ x: left, y: bottom - band, width, height: band, color: rgb(0.95, 0.96, 0.97) });
    page.drawText(footer, {
      x: left + footerSize * 1.5,
      y: bottom - band + (band - footerSize) / 2 + 1,
      size: footerSize,
      font,
      color: rgb(0.2, 0.22, 0.26),
      maxWidth: width - footerSize * 3,
    });
  }

  // The details go in the file's properties as well as on the page.
  doc.setTitle(title);
  doc.setSubject(`Sample viewed from ${viewer.ip} at ${viewer.time}, view ${viewer.viewId}`);
  doc.setKeywords(["Bamboo Reports", "sample", viewer.viewId]);
  doc.setProducer("Bamboo Reports");
  doc.setCreator("Bamboo Reports");

  return doc.save();
};

export default async (req: Request, context: NetlifyContext) => {
  if (req.method !== "GET") return new Response("Method not allowed", { status: 405 });

  const report = new URL(req.url).searchParams.get("report") ?? "";
  const sample = Object.hasOwn(SAMPLES, report) ? SAMPLES[report] : undefined;
  if (!sample) return new Response("Unknown report", { status: 404 });

  const clean = await loadSample(sample.file);
  if (!clean) {
    console.warn(`Sample file missing: samples/${sample.file}`);
    return new Response("Sample not available", { status: 503 });
  }

  const viewer = viewerDetails(req, context);
  const stamped = await stamp(clean, sample.title, viewer);

  // The function log is the record of who viewed a sample, so this one logs.
  // eslint-disable-next-line no-console
  console.log(
    JSON.stringify({
      event: "sample_view",
      report,
      ...viewer,
      userAgent: req.headers.get("user-agent"),
      referer: req.headers.get("referer"),
    }),
  );

  return new Response(stamped, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="sample.pdf"',
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
};

export const config = { path: "/api/sample-report" };
