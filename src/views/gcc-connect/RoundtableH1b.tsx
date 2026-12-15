import GccConnectShell from "@/components/gcc-connect/GccConnectShell";
import StructuredData from "@/components/StructuredData";
import { SITE_URL } from "@/lib/seo";
import { ScheduleCallSection } from "@/components/gcc-connect/ScheduleCall";
import { GCC_CONNECT_PATH, H1B_ROUNDTABLE_PATH, THEMES_HREF, img } from "@/components/gcc-connect/content";
import {
  Eyebrow,
  GcButton,
  HeroBreadcrumb,
  MetaStrip,
  column,
  h1Class,
  h2Class,
  heroHighlight,
  ledeClass,
  pageX,
  sectionY,
} from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

type Seat = { left: number; top: number; dot?: number };

type Participant = { name: string; title?: string; company?: string; photo: string; seat: Seat };

/** "Title, Company" on one line, for captions and image descriptions. */
const roleOf = (person: Participant) => [person.title, person.company].filter(Boolean).join(", ");

// Seats around the table, as percentages of the diagram. Guests along the
// top and bottom edges have a yellow place marker on the table edge (dot is
// its vertical position); the four at the ends sit off the table.
const PARTICIPANTS: Participant[] = [
  { name: "Anisha Chawla", title: "Lead Global Events", company: "Amagi", photo: "anisha-chawla", seat: { left: 20, top: 12, dot: 30 } },
  { name: "Diptarup Chakrabarti", title: "Fractional CMO", photo: "diptarup-chakrabarti", seat: { left: 32, top: 12, dot: 30 } },
  { name: "Glen Mary George", title: "Marketing Director", company: "Bloom Value Corporation", photo: "glen-mary-george", seat: { left: 44, top: 12, dot: 30 } },
  { name: "Kieran Thakky", title: "Director Marketing Global", company: "Harman", photo: "kieran-thakky", seat: { left: 56, top: 12, dot: 30 } },
  { name: "Madhav Vemuri", company: "Inpace, formerly ABB", photo: "madhav-vemuri", seat: { left: 68, top: 12, dot: 30 } },
  { name: "Pamela Kundu", title: "Sales Director", company: "Celonis", photo: "pamela-kundu", seat: { left: 80, top: 12, dot: 30 } },
  { name: "Prem Kumar", title: "VP Sales and Demand Generation", company: "NLB Services", photo: "prem-kumar", seat: { left: 94.5, top: 36 } },
  { name: "Randeep Singh", title: "Head Captive Business", company: "Yethi Consulting", photo: "randeep-singh", seat: { left: 94.5, top: 64 } },
  { name: "Ritesh Kapoor", title: "VP Marketing and Comms", company: "Accenture", photo: "ritesh-kapoor", seat: { left: 80, top: 88, dot: 70 } },
  { name: "Shivam Gupta", title: "Growth Marketing Lead", company: "Routematic", photo: "shivam-gupta", seat: { left: 68, top: 88, dot: 70 } },
  { name: "Shivendra Tripathi", title: "Associate Director Performance Marketing", company: "Facilio", photo: "shivendra-tripathi", seat: { left: 56, top: 88, dot: 70 } },
  { name: "Souvik Mukherjee", title: "Marketing and Communications Lead", company: "Tietoevry India", photo: "souvik-mukherjee", seat: { left: 44, top: 88, dot: 70 } },
  { name: "Tarun Devasia", title: "CMO", company: "Ramco", photo: "tarun-devasia", seat: { left: 32, top: 88, dot: 70 } },
  { name: "Vinod Kumar", title: "SVP Head Marketing", company: "247.ai", photo: "vinod-kumar", seat: { left: 20, top: 88, dot: 70 } },
  { name: "Vivek Veeraraghavan", title: "Senior VP Digital Transformation APAC", company: "Northern Trust", photo: "vivek-veeraraghavan", seat: { left: 5.5, top: 50 } },
];

const byName = (name: string) => PARTICIPANTS.find((person) => person.name === name)!;

const AGREED = [
  {
    title: "India’s advantage is strategic",
    body: "The H-1B policy shift is less a shock and more a reset. Leaders see India moving from execution to value creation as global models rebalance.",
  },
  {
    title: "GCCs are decision engines",
    body: "R&D, customer support, engineering, marketing and procurement are already run from India, with budget and innovation control.",
  },
  {
    title: "Scale beats regional rivals",
    body: "Vietnam and Southeast Asia are rising, but when enterprises need 10,000 to 50,000 people with consistent delivery, India still wins on depth and scale.",
  },
];

/**
 * The event gallery: small groups facing the camera, with no person in more
 * than one photo and no photo reused elsewhere on the site (the GCC Connect
 * page has its own), so the page doesn't repeat a face or a frame.
 */
const MOSAIC = [
  { photo: "h-1b-three-leaders-at-the-table", alt: "Three leaders at the roundtable", width: 2400, height: 1600, place: "col-[1/9] row-[1/3]", position: "object-[center_75%]" },
  { photo: "h-1b-host-with-a-guest", alt: "The host with a guest before the session", width: 1400, height: 933, place: "col-[9/13] row-[1/2]", position: "object-[center_30%]" },
  { photo: "h-1b-two-leaders-in-conversation", alt: "Two leaders in conversation at the table", width: 1400, height: 933, place: "col-[9/13] row-[2/3]", position: "object-[center_35%]" },
  { photo: "h-1b-leaders-by-the-window", alt: "Two leaders at the table by the window", width: 1400, height: 933, place: "col-[1/5] row-[3/4]", position: "object-[center_35%]" },
  { photo: "h-1b-two-guests-seated", alt: "Two guests seated at the table", width: 1400, height: 933, place: "col-[5/9] row-[3/4]", position: "object-[40%_35%]" },
  { photo: "h-1b-two-leaders-at-the-table", alt: "Two leaders seated side by side", width: 1400, height: 933, place: "col-[9/13] row-[3/4]", position: "object-[40%_30%]" },
];

const TESTIMONIALS = [
  {
    person: byName("Kieran Thakky"),
    quote: "The room was packed with CMOs and GCC leaders who aren’t just talking strategy, they’re living it.",
  },
  {
    person: byName("Glen Mary George"),
    quote: "An energizing roundtable with sharp insights on global marketing and GCCs.",
  },
];

const personPhoto = (photo: string) => img(`people/${photo}`);

/** Top-down sketch of the table with each guest's photo at their seat. Desktop only. */
const SeatingDiagram = () => (
  <div className="overflow-x-auto py-2 max-[760px]:hidden">
    <div className="relative aspect-[2.35/1] w-full min-w-[640px]">
      <div className="absolute inset-x-[11%] inset-y-[22%] flex flex-col items-center justify-center gap-1 rounded-full bg-neutral-900 text-center text-white">
        <div className="text-2xl font-bold leading-[1.1] tracking-[-0.02em]">15 leaders, one table</div>
        <div className="text-sm text-white/75">Hilton Bengaluru, November 2025</div>
      </div>
      {PARTICIPANTS.map((person, index) => (
        <div key={person.name} className="contents">
          {person.seat.dot !== undefined ? (
            <span
              aria-hidden="true"
              className="absolute aspect-square w-[1.1%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F2D21B]"
              style={{ left: `${person.seat.left}%`, top: `${person.seat.dot}%` }}
            />
          ) : null}
          <span
            className="absolute w-[7.2%] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${person.seat.left}%`, top: `${person.seat.top}%` }}
          >
            <img
              src={personPhoto(person.photo)}
              alt={`${person.name}, ${roleOf(person)}`}
              title={`${person.name}, ${roleOf(person)}`}
              width={240}
              height={240}
              loading="lazy"
              decoding="async"
              className="block aspect-square w-full rounded-full object-cover shadow-[0_0_0_3px_#FFFFFF,0_6px_16px_rgba(12,14,18,0.18)]"
            />
            <span className="absolute -bottom-[4%] -right-[4%] flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-1.5 text-[12px] font-semibold tabular-nums text-white">
              {index + 1}
            </span>
          </span>
        </div>
      ))}
    </div>
  </div>
);

const RoundtableH1b = () => (
  <GccConnectShell>
    <StructuredData
      type="breadcrumb"
      data={{
        items: [
          { name: "GCC Connect", url: `${SITE_URL}${GCC_CONNECT_PATH}` },
          { name: "H-1B shock or strategic reset?", url: `${SITE_URL}${H1B_ROUNDTABLE_PATH}` },
        ],
      }}
    />
    {/* Hero */}
    <section className="relative overflow-hidden bg-neutral-900 text-white">
      <img
        src={img("h-1b-group-outdoors")}
        alt="The fifteen leaders who joined the roundtable, outside the Hilton Bengaluru"
        width={2400}
        height={1600}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[center_52%] max-[760px]:!h-[300px] max-[760px]:object-[center_45%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,23,0.16)_0,rgba(23,23,23,0.08)_210px,rgba(23,23,23,0.88)_350px,rgba(23,23,23,0.96)_100%)] max-[760px]:!bg-[linear-gradient(180deg,rgba(23,23,23,0.1)_0,rgba(23,23,23,0.1)_130px,#171717_290px)]"
      />
      <div className={cn(pageX, "relative pb-14 pt-[300px] max-[760px]:!pb-10 max-[760px]:!pt-[236px]")}>
        <div className={cn(column, "flex flex-col gap-4")}>
          <HeroBreadcrumb items={[{ label: "GCC Connect", href: GCC_CONNECT_PATH }, { label: "Past roundtables" }]} />
          <h1 className={h1Class}>
            H-1B shock or <span className={heroHighlight}>strategic reset?</span>
          </h1>
          <p className="m-0 max-w-[720px] text-lg leading-[1.55] text-white/90">
            Fifteen leaders across marketing, strategy, sales and GCC operations on how global delivery and
            decision-making are being rebuilt around India.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <GcButton href={THEMES_HREF} size="lg" arrow>
              Host a room like this
            </GcButton>
            <GcButton href={THEMES_HREF} variant="outlineLight" size="lg">
              Join the next one
            </GcButton>
          </div>
        </div>
      </div>
    </section>

    <MetaStrip
      items={[
        { label: "Where", value: "Hilton Bengaluru" },
        { label: "When", value: "November 2025" },
        { label: "Format", value: "Executive roundtable" },
        { label: "In the room", value: "15 leaders" },
        { label: "Hosted by", value: "Research NXT and Bamboo Reports" },
      ]}
    />

    {/* Highlights */}
    <section id="highlights" className={cn(pageX, sectionY)}>
      <div className={cn(column, "flex flex-col gap-16")}>
        {/* The quote and the room's conclusion share a row, so neither sits alone in a half-empty band. */}
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-end">
          <figure className="m-0 flex flex-col gap-6 lg:col-span-7">
            <Eyebrow as="figcaption">Heard at the table</Eyebrow>
            <blockquote className="m-0 text-balance text-display-sm font-display text-ink">
              “This is not outsourcing shock. It is intelligent insourcing.”
            </blockquote>
          </figure>
          <div className="flex flex-col gap-4 border-t border-line-strong pt-6 lg:col-span-5">
            <Eyebrow>The room’s conclusion</Eyebrow>
            <p className="m-0 text-balance text-figure-sm font-display-soft text-ink">
              Global capability centres are in India because capability is higher.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Eyebrow>Takeaways</Eyebrow>
            <h2 className={h2Class}>What the room agreed on</h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8">
            {AGREED.map((point) => (
              <div key={point.title} className="min-w-0">
                <h3 className="m-0 border-t-2 border-ink py-4 text-title font-bold">
                  {point.title}
                </h3>
                <p className="m-0 border-t border-line pt-4 text-base leading-[1.6] text-ink-soft">{point.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Photo mosaic, in the same section so it follows the takeaways at the section's own rhythm. */}
        <div className="grid auto-rows-[232px] grid-cols-12 gap-4 max-[760px]:auto-rows-[148px] max-[760px]:grid-cols-2 max-[760px]:gap-3">
          {MOSAIC.map((photo, index) => (
            <img
              key={photo.photo}
              src={img(photo.photo)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              decoding="async"
              className={cn(
                "block size-full min-h-0 rounded-lg object-cover",
                // On phones: the lead photo large across both columns, the rest in
                // pairs, and an odd one out across both.
                index === 0
                  ? "max-[760px]:!col-span-2 max-[760px]:!row-span-2"
                  : index === MOSAIC.length - 1 && MOSAIC.length % 2 === 0
                    ? "max-[760px]:!col-span-2 max-[760px]:!row-auto"
                    : "max-[760px]:!col-auto max-[760px]:!row-auto",
                photo.place,
                photo.position ?? "object-center",
              )}
            />
          ))}
        </div>
      </div>
    </section>

    {/* Who was there */}
    <section id="room" className={cn(pageX, sectionY, "bg-surface-subtle")}>
      <div className={cn(column, "flex flex-col gap-14")}>
        <div className="flex max-w-[720px] flex-col gap-4">
          <Eyebrow>Participants</Eyebrow>
          <h2 className={h2Class}>Who was at the table</h2>
          <p className={ledeClass}>
            Marketing, sales and operations leaders from GCCs and from the companies that work with them.
          </p>
        </div>
        <SeatingDiagram />
        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-x-12 p-0">
          {PARTICIPANTS.map((person, index) => (
            <li key={person.name} className="flex items-baseline gap-3 border-t border-line py-4">
              <span className="w-6 flex-none text-sm font-semibold tabular-nums text-ink-muted">{index + 1}</span>
              <span className="flex min-w-0 flex-col text-base text-ink-soft">
                <strong className="text-ink">{person.name}</strong>
                {person.title ? <span>{person.title}</span> : null}
                {person.company ? <span>{person.company}</span> : null}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* What participants said */}
    <section className={cn(pageX, sectionY)}>
      <div className={cn(column, "flex flex-col gap-10")}>
        <div className="flex flex-col gap-4">
          <Eyebrow>Feedback</Eyebrow>
          <h2 className={h2Class}>What participants said</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-x-16 gap-y-10">
          {TESTIMONIALS.map(({ person, quote }) => (
            <figure key={person.name} className="m-0 flex flex-col gap-8 border-t-2 border-ink pt-8">
              <blockquote className="m-0 text-pretty text-title font-semibold text-ink">“{quote}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-4">
                <img
                  src={personPhoto(person.photo)}
                  alt=""
                  width={240}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  className="block size-14 flex-none rounded-full object-cover"
                />
                <span className="text-sm leading-[1.45] text-ink-soft">
                  <strong className="block text-base text-ink">{person.name}</strong>
                  {roleOf(person)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-10">
          <GcButton href={THEMES_HREF} variant="outline" arrow>
            See the 2027 themes
          </GcButton>
          <span className="text-base text-ink-muted">The themes for the next roundtables, and who would be in each room.</span>
        </div>
      </div>
    </section>

    <ScheduleCallSection surface="subtle" />
  </GccConnectShell>
);

export default RoundtableH1b;
