import GccConnectShell from "@/components/gcc-connect/GccConnectShell";
import { FormButton } from "@/components/gcc-connect/GccForms";
import { GCC_CONNECT_PATH, THEMES_HREF, img } from "@/components/gcc-connect/content";
import { THEMES } from "@/components/gcc-connect/themes";
import {
  CtaCard,
  Dash,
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

type Participant = { name: string; role: string; photo: string; seat: Seat };

// Seats around the table, as percentages of the diagram. Guests along the
// top and bottom edges have a yellow place marker on the table edge (dot is
// its vertical position); the four at the ends sit off the table.
const PARTICIPANTS: Participant[] = [
  { name: "Anisha Chawla", role: "Lead Global Events, Amagi", photo: "anisha-chawla", seat: { left: 20, top: 12, dot: 30 } },
  { name: "Diptarup Chakrabarti", role: "Fractional CMO", photo: "diptarup-chakrabarti", seat: { left: 32, top: 12, dot: 30 } },
  { name: "Glen Mary George", role: "Marketing Director, Bloom Value Corporation", photo: "glen-mary-george", seat: { left: 44, top: 12, dot: 30 } },
  { name: "Kieran Thakky", role: "Director Marketing Global, Harman", photo: "kieran-thakky", seat: { left: 56, top: 12, dot: 30 } },
  { name: "Madhav Vemuri", role: "Inpace, formerly ABB", photo: "madhav-vemuri", seat: { left: 68, top: 12, dot: 30 } },
  { name: "Pamela Kundu", role: "Sales Director, Celonis", photo: "pamela-kundu", seat: { left: 80, top: 12, dot: 30 } },
  { name: "Prem Kumar", role: "VP Sales and Demand Generation, NLB Services", photo: "prem-kumar", seat: { left: 94.5, top: 36 } },
  { name: "Randeep Singh", role: "Head Captive Business, Yethi Consulting", photo: "randeep-singh", seat: { left: 94.5, top: 64 } },
  { name: "Ritesh Kapoor", role: "VP Marketing and Comms, Accenture", photo: "ritesh-kapoor", seat: { left: 80, top: 88, dot: 70 } },
  { name: "Shivam Gupta", role: "Growth Marketing Lead, Routematic", photo: "shivam-gupta", seat: { left: 68, top: 88, dot: 70 } },
  { name: "Shivendra Tripathi", role: "Associate Director Performance Marketing, Facilio", photo: "shivendra-tripathi", seat: { left: 56, top: 88, dot: 70 } },
  { name: "Souvik Mukherjee", role: "Marketing and Communications Lead, Tietoevry India", photo: "souvik-mukherjee", seat: { left: 44, top: 88, dot: 70 } },
  { name: "Tarun Devasia", role: "CMO, Ramco", photo: "tarun-devasia", seat: { left: 32, top: 88, dot: 70 } },
  { name: "Vinod Kumar", role: "SVP Head Marketing, 247.ai", photo: "vinod-kumar", seat: { left: 20, top: 88, dot: 70 } },
  { name: "Vivek Veeraraghavan", role: "Senior VP Digital Transformation APAC, Northern Trust", photo: "vivek-veeraraghavan", seat: { left: 5.5, top: 50 } },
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

const MOSAIC = [
  { photo: "room-in-session", alt: "The roundtable in session at the Hilton Bengaluru", width: 1512, height: 794, place: "col-[1/9] row-[1/3]", position: "object-[center_45%]" },
  { photo: "leaders-mid-discussion", alt: "Two leaders mid-discussion", width: 492, height: 386, place: "col-[9/13] row-[1/2]" },
  { photo: "leader-making-a-point", alt: "A leader making a point to the room", width: 492, height: 386, place: "col-[9/13] row-[2/3]" },
  { photo: "leaders-listening", alt: "Leaders listening at the table", width: 492, height: 386, place: "col-[1/5] row-[3/4]" },
  { photo: "passing-a-card", alt: "Passing a card across the table", width: 492, height: 387, place: "col-[5/9] row-[3/4]" },
  { photo: "conversation-over-lunch", alt: "A conversation over lunch", width: 492, height: 387, place: "col-[9/13] row-[3/4]" },
];

const TESTIMONIALS = [
  {
    person: byName("Vivek Veeraraghavan"),
    quote:
      "Was great to be a part of the roundtable on future of GCC’s to exchange thoughts and ideas. Great perspectives and a lot of learning.",
  },
  {
    person: byName("Kieran Thakky"),
    quote:
      "Getting to both share my thoughts and soak up insights from some of the sharpest marketing minds in the GCC space was energizing. The level of conversation, the real-talk about challenges we’re all facing, and the actionable ideas that came out of it? Awesome.",
  },
  {
    person: byName("Madhav Vemuri"),
    quote:
      "It was an excellent opportunity and a truly enriching experience to connect with so many GCC leaders across a diverse range of industries and business domains.",
  },
];

const personPhoto = (photo: string) => img(`people/${photo}`);

/** Top-down sketch of the table with each guest's photo at their seat. Desktop only. */
const SeatingDiagram = () => (
  <div className="overflow-x-auto py-2 max-[760px]:hidden">
    <div className="relative aspect-[2.35/1] w-full min-w-[640px]">
      <div className="absolute inset-x-[11%] inset-y-[22%] flex flex-col items-center justify-center gap-1 rounded-full bg-[#171717] text-center text-white">
        <div className="text-[30px] font-bold leading-[1.1] tracking-[-0.02em]">15 leaders, one table</div>
        <div className="text-[15px] text-[#C9CED6]">Hilton Bengaluru, November 2025</div>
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
              alt={`${person.name}, ${person.role}`}
              title={`${person.name}, ${person.role}`}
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
  <GccConnectShell active="past">
    {/* Hero */}
    <section className="relative overflow-hidden bg-[#171717] text-white">
      <img
        src={img("h-1b-group-photo")}
        alt="The fifteen leaders who joined the roundtable, outside the Hilton Bengaluru"
        width={1512}
        height={794}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[center_22%] max-[760px]:!h-[300px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,23,0.16)_0,rgba(23,23,23,0.08)_210px,rgba(23,23,23,0.88)_350px,rgba(23,23,23,0.96)_100%)] max-[760px]:!bg-[linear-gradient(180deg,rgba(23,23,23,0.1)_0,rgba(23,23,23,0.1)_130px,#171717_290px)]"
      />
      <div className={cn(pageX, "relative pb-16 pt-[360px] max-[760px]:!pb-10 max-[760px]:!pt-[236px]")}>
        <div className={cn(column, "flex flex-col gap-4")}>
          <HeroBreadcrumb items={[{ label: "GCC Connect", href: GCC_CONNECT_PATH }, { label: "Past roundtables" }]} />
          <h1 className={cn(h1Class, "text-[60px]")}>
            H-1B shock or <span className={heroHighlight}>strategic reset?</span>
          </h1>
          <p className="m-0 max-w-[720px] text-[20px] leading-[1.55] text-[#E4E7EB]">
            Fifteen leaders across marketing, strategy, sales and GCC operations on how global delivery and
            decision-making are being rebuilt around India.
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <FormButton form="host" size="lg" arrow>
              Host a room like this
            </FormButton>
            <FormButton form="rsvp" variant="outlineLight" size="lg">
              Join the next one
            </FormButton>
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
      <div className={cn(column, "flex flex-col gap-[72px]")}>
        <figure className="m-0 flex flex-wrap items-end gap-x-16 gap-y-8">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
            <figcaption className="flex items-center gap-2 text-[15px] font-semibold text-[#5E6672]">
              <Dash />
              <span>Heard at the table</span>
            </figcaption>
            <blockquote className="m-0 max-w-[800px] text-[60px] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink max-[760px]:!text-[40px]">
              “This is not outsourcing shock. It is <span className="text-primary">intelligent insourcing.</span>”
            </blockquote>
          </div>
          <blockquote className="m-0 max-w-[340px] flex-[1_1_280px] border-l-2 border-ink pl-6 text-[22px] font-medium leading-[1.4] text-ink-soft">
            “Global capability centres are in India because capability is higher.”
          </blockquote>
        </figure>

        <div className="flex flex-col gap-8">
          <h2 className={h2Class}>What the room agreed on</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8">
            {AGREED.map((point) => (
              <div key={point.title} className="min-w-0">
                <h3 className="m-0 border-t-2 border-ink py-4 text-[22px] font-bold leading-[1.3] tracking-[-0.01em]">
                  {point.title}
                </h3>
                <p className="m-0 border-t border-line pt-4 text-[17px] leading-[1.6] text-ink-soft">{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Photo mosaic */}
    <section className={cn(pageX, "pb-[104px]")}>
      <div className={cn(column, "grid auto-rows-[232px] grid-cols-12 gap-4")}>
        {MOSAIC.map((photo) => (
          <img
            key={photo.photo}
            src={img(photo.photo)}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            decoding="async"
            className={cn(
              "block size-full min-h-0 rounded-2xl object-cover max-[760px]:!col-[1/-1] max-[760px]:!row-auto",
              photo.place,
              photo.position ?? "object-center",
            )}
          />
        ))}
      </div>
    </section>

    {/* Who was there */}
    <section id="room" className={cn(pageX, sectionY, "bg-[#F2F5F8]")}>
      <div className={cn(column, "flex flex-col gap-14")}>
        <div className="flex max-w-[720px] flex-col gap-4">
          <h2 className={h2Class}>Who was at the table</h2>
          <p className={ledeClass}>
            Marketing, sales and operations leaders from GCCs and from the companies that work with them.
          </p>
        </div>
        <SeatingDiagram />
        <ol className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-x-12 p-0">
          {PARTICIPANTS.map((person, index) => (
            <li key={person.name} className="flex items-baseline gap-3 border-t border-line py-4">
              <span className="w-6 flex-none text-[14px] font-semibold tabular-nums text-[#5E6672]">{index + 1}</span>
              <span className="text-[16px] text-ink-soft">
                <strong className="block text-[17px] text-ink">{person.name}</strong>
                {person.role}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>

    {/* What participants said */}
    <section className={cn(pageX, sectionY)}>
      <div className={cn(column, "flex flex-col gap-10")}>
        <h2 className={h2Class}>What participants said</h2>
        <div className="flex flex-wrap items-start gap-x-8 gap-y-10">
          {TESTIMONIALS.map(({ person, quote }) => (
            <figure key={person.name} className="m-0 min-w-0 flex-[1_1_300px]">
              <figcaption className="flex min-h-[108px] items-center gap-4 border-t-2 border-ink py-4">
                <img
                  src={personPhoto(person.photo)}
                  alt={person.name}
                  width={240}
                  height={240}
                  loading="lazy"
                  decoding="async"
                  className="block size-14 flex-none rounded-full object-cover"
                />
                <span className="text-[15px] leading-[1.45] text-ink-soft">
                  <strong className="block text-[17px] text-ink">{person.name}</strong>
                  {person.role}
                </span>
              </figcaption>
              <blockquote className="m-0 border-t border-line pt-5 text-[18px] leading-[1.55] text-ink">“{quote}”</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>

    {/* Closing call to action */}
    <section className={cn(pageX, sectionY, "bg-[#F2F5F8]")}>
      <div className={cn(column, "flex flex-wrap gap-6")}>
        <CtaCard
          surface="white"
          eyebrow="For companies that sell to GCCs"
          title="Host a room like this"
          body={`Pick from ${THEMES.length} themes for 2027, or tell us the leaders you want to meet.`}
        >
          <FormButton form="host" arrow>
            Send a host enquiry
          </FormButton>
          <GcButton href={THEMES_HREF} variant="outline" arrow>
            See the 2027 themes
          </GcButton>
        </CtaCard>
        <CtaCard
          surface="white"
          eyebrow="For GCC leaders"
          title="Join the next one"
          body="Tell us your role, your city and the topics you care about. We will invite you when a room fits."
        >
          <FormButton form="rsvp" variant="blue" arrow>
            RSVP for 2027
          </FormButton>
        </CtaCard>
      </div>
    </section>
  </GccConnectShell>
);

export default RoundtableH1b;
