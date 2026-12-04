import GccConnectShell from "@/components/gcc-connect/GccConnectShell";
import { FormButton } from "@/components/gcc-connect/GccForms";
import ThemeExplorer from "@/components/gcc-connect/ThemeExplorer";
import { H1B_ROUNDTABLE_PATH, img } from "@/components/gcc-connect/content";
import { THEMES } from "@/components/gcc-connect/themes";
import {
  CtaCard,
  Dash,
  GcButton,
  MetaItem,
  Timeline,
  column,
  eyebrowClass,
  h1Class,
  h2Class,
  heroHighlight,
  ledeClass,
  pageX,
  sectionY,
  toThemeRow,
  type TimelineStep,
} from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

const PRINCIPLES = [
  { title: "One theme", body: "Each room is built around a single question that GCC leaders are working on now." },
  { title: "The right people", body: "Leaders at Head level and above, picked for the theme from our GCC data." },
  { title: "A closed door", body: "A small table where people say what is working and what is not." },
  { title: "A record after", body: "You get the summary, the feedback and the list of who attended." },
];

const FORMATS = [
  {
    label: "Format 1",
    title: "Setup only",
    summary: "We fill the room. You run the rest.",
    items: ["The right GCC leaders at the table"],
    tone: "white",
  },
  {
    label: "Format 2",
    title: "Plus content and moderation",
    summary: "We also shape and lead the conversation.",
    items: [
      "The right GCC leaders at the table",
      "Content for the discussion",
      "Custom research on the theme",
      "We present and moderate on site",
    ],
    tone: "tint",
  },
  {
    label: "Format 3",
    title: "End-to-end",
    summary: "We run the whole roundtable.",
    items: [
      "The right GCC leaders at the table",
      "Content for the discussion",
      "Custom research on the theme",
      "We present and moderate on site",
      "Venue",
      "Food",
      "Gifts for guests",
    ],
    tone: "blue",
  },
] as const;

const FORMAT_TONES = {
  white: { card: "bg-white text-ink", label: "text-primary", body: "text-ink-soft", tick: "bg-primary", tickStroke: "#FFFFFF" },
  tint: { card: "bg-[#D9E9F5] text-ink", label: "text-[#005F9F]", body: "text-[#22303C]", tick: "bg-primary", tickStroke: "#FFFFFF" },
  blue: { card: "bg-primary text-white", label: "text-white", body: "text-white", tick: "bg-white", tickStroke: "#0077C7" },
} as const;

const STEPS: TimelineStep[] = [
  { label: "Week 1", title: "Agree the plan", body: "Theme, city, date, accounts" },
  { label: "Weeks 1 to 3", title: "Build the guest list", body: "We pick and check every leader against the theme" },
  { label: "Weeks 3 to 5", title: "Invite and confirm", body: "Email, LinkedIn and WhatsApp, with follow-ups to the day before" },
  { label: "Week 5", title: "The roundtable", body: "Event day", highlight: true },
  { label: "After", title: "The record", body: "Summary, feedback and the list of who attended" },
];

const TESTIMONIAL_GROUPS: { host: string; city: string; quotes: { text?: string; name: string }[] }[] = [
  {
    host: "Thoughtworks",
    city: "Bengaluru",
    quotes: [
      { text: "A great session, and I would definitely join future roundtables.", name: "Abhishek Shrimali" },
      { text: "A really good, informative session.", name: "Hemes S" },
      { text: "An interesting morning. Thank you for hosting it.", name: "Jagadeesh Jeeva" },
      { text: "A great experience. I have already shared the insights with my team.", name: "Sambhavi Nandakumar" },
    ],
  },
  {
    host: "Zoho",
    city: "Mumbai",
    quotes: [
      { text: "A wonderful roundtable. I learned a great deal about marketing and campaign management.", name: "Abhishek Mahimkar" },
      { text: "It was great to sit down with fellow peers. Thanks to Zoho for all the insights.", name: "Lijo Mathew" },
      { text: "A great session. I will certainly be back for future roundtables.", name: "Sudhir Gaonkar" },
    ],
  },
  {
    host: "Zoho",
    city: "Delhi",
    quotes: [
      { text: "Thank you for hosting this session. It was great to be part of it.", name: "Sourabh Goyal" },
      { text: "Really interesting. I came away with many new insights on campaigns.", name: "Niyaatii Swami" },
      { text: "Really good and informative. Thank you for hosting it.", name: "Dhruv Bhatnagar" },
    ],
  },
  {
    host: "Zoho",
    city: "Bengaluru",
    // Quotes still to come from these guests; the design shows a placeholder.
    quotes: [{ name: "Anoop Prakash" }, { name: "Vinod Dangi" }, { name: "Mukul Dongre" }],
  },
];

const CLIENT_LOGOS = [
  { src: img("logos/zoho"), alt: "Zoho", width: 275, height: 120, className: "h-10" },
  { src: img("logos/zoho-campaigns"), alt: "Zoho Campaigns", width: 380, height: 90, className: "h-[30px]" },
  { src: img("logos/thoughtworks"), alt: "Thoughtworks", width: 392, height: 66, className: "h-[22px]" },
];

const GccConnect = () => (
  <GccConnectShell active="roundtables" formAnchors={{ host: "#host", rsvp: "#join" }}>
    {/* Hero */}
    <section className="relative overflow-hidden bg-[#171717] text-white">
      <img
        src={img("room-in-session")}
        alt="GCC leaders around the table at our Bengaluru roundtable"
        width={1512}
        height={794}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[60%_40%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,23,23,0.95)_0%,rgba(23,23,23,0.84)_36%,rgba(23,23,23,0.3)_70%,rgba(23,23,23,0.12)_100%)] max-[760px]:!bg-[rgba(23,23,23,0.76)]"
      />
      <div className={cn(pageX, "relative pb-[152px] pt-[144px] max-[760px]:!pb-20 max-[760px]:!pt-[72px]")}>
        <div className={column}>
          <div className="flex max-w-[660px] flex-col gap-6">
            <h1 className={cn(h1Class, "text-[64px]")}>
              Closed-door roundtables with <span className={heroHighlight}>India’s GCC leaders</span>
            </h1>
            <p className="m-0 max-w-[540px] text-[20px] leading-[1.55] text-[#E4E7EB]">
              One theme, one table, and the senior leaders who run global capability centres in India. You host the
              conversation. We fill the room.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <GcButton href="#host" size="lg" arrow>
                Host a roundtable
              </GcButton>
              <GcButton href="#join" variant="outlineLight" size="lg">
                Join as a GCC leader
              </GcButton>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* What a roundtable is */}
    <section className={cn(pageX, sectionY)}>
      <div className={cn(column, "flex flex-wrap items-center gap-x-[72px] gap-y-14")}>
        <img
          src={img("leaders-mid-discussion")}
          alt="Two leaders mid-discussion at a roundtable"
          width={492}
          height={386}
          loading="lazy"
          decoding="async"
          className="block aspect-[5/4] w-full min-w-0 flex-[1_1_420px] rounded-[24px] object-cover"
        />
        <div className="flex min-w-0 flex-[1.2_1_480px] flex-col gap-8">
          <h2 className={h2Class}>
            A working conversation, <span className="text-primary">not a panel</span>
          </h2>
          <dl className="m-0 border-b border-[#C5CED8]">
            {PRINCIPLES.map((item) => (
              <div key={item.title} className="flex flex-wrap gap-x-6 gap-y-1 border-t border-[#C5CED8] py-5">
                <dt className="flex-[0_0_168px] text-[19px] font-bold">{item.title}</dt>
                <dd className="m-0 flex-[1_1_260px] text-[17px] text-ink-soft">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>

    {/* Formats */}
    <section id="formats" className={cn(pageX, sectionY, "bg-[#F2F5F8]")}>
      <div className={cn(column, "flex flex-col gap-12")}>
        <div className="flex max-w-[720px] flex-col gap-4">
          <h2 className={h2Class}>Choose how much of the roundtable we run</h2>
          <p className={ledeClass}>Start with the room alone, or hand us the whole roundtable.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] items-end gap-4">
          {FORMATS.map((format) => {
            const tone = FORMAT_TONES[format.tone];
            return (
              <div key={format.title} className={cn("flex flex-col gap-2.5 rounded-[20px] p-8", tone.card)}>
                <div className={cn("text-[14px] font-semibold", tone.label)}>{format.label}</div>
                <h3 className="m-0 text-[26px] font-bold leading-[1.2] tracking-[-0.015em]">{format.title}</h3>
                <p className={cn("m-0 mb-3 text-[17px] leading-[1.6]", tone.body)}>{format.summary}</p>
                <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {format.items.map((item) => (
                    <li key={item} className={cn("flex gap-2.5 text-[16px] leading-[1.45]", tone.body)}>
                      <span
                        aria-hidden="true"
                        className={cn("mt-[3px] inline-flex size-5 flex-none items-center justify-center rounded-full", tone.tick)}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={tone.tickStroke} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <FormButton form="host" arrow>
            Ask about a format
          </FormButton>
          <span className="text-[16px] text-[#5E6672]">We quote each roundtable once the theme and city are set.</span>
        </div>
      </div>
    </section>

    {/* How it runs */}
    <section id="how" className={cn(pageX, sectionY)}>
      <div className={cn(column, "flex flex-wrap items-center gap-x-[72px] gap-y-14")}>
        <div className="flex min-w-0 flex-[1.2_1_480px] flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 className={h2Class}>Five weeks from agreement to the roundtable</h2>
            <p className={ledeClass}>
              Most of that time goes into the guest list. It is the part that decides whether the room is worth your
              time.
            </p>
          </div>
          <Timeline steps={STEPS} />
        </div>
        <img
          src={img("leader-making-a-point")}
          alt="A leader making a point to the room"
          width={492}
          height={386}
          loading="lazy"
          decoding="async"
          className="block aspect-[4/5] w-full min-w-0 flex-[1_1_380px] rounded-[24px] object-cover"
        />
      </div>
    </section>

    {/* Our own roundtable */}
    <section className={cn(pageX, sectionY, "bg-[#F2F5F8]")}>
      <div className={cn(column, "flex flex-col gap-10")}>
        <img
          src={img("h-1b-group-photo")}
          alt="The fifteen leaders at our Bengaluru roundtable"
          width={1512}
          height={794}
          loading="lazy"
          decoding="async"
          className="block aspect-[21/9] w-full rounded-[24px] object-cover object-[center_32%]"
        />
        <div className="flex flex-wrap gap-x-16 gap-y-6">
          <div className="min-w-0 flex-[1_1_380px]">
            <div className={eyebrowClass}>Our own roundtable</div>
            <h2 className={cn(h2Class, "mt-2")}>H-1B shock or strategic reset?</h2>
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col items-start gap-6">
            <p className="m-0 text-[18px] leading-[1.6] text-ink-soft">
              Leaders across marketing, strategy, sales and GCC operations on how global delivery and decision-making
              are being rebuilt around India.
            </p>
            <div className="flex flex-wrap gap-x-12 gap-y-4">
              <MetaItem label="In the room" value="15 leaders" />
              <MetaItem label="Where" value="Hilton Bengaluru" />
              <MetaItem label="When" value="November 2025" />
            </div>
            <GcButton href={H1B_ROUNDTABLE_PATH} variant="outline" arrow>
              Read the highlights
            </GcButton>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className={cn(pageX, sectionY)}>
      <div className={cn(column, "flex flex-col gap-14")}>
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-baseline gap-x-16 gap-y-3">
            <h2 className={cn(h2Class, "flex-[1_1_360px]")}>What guests said afterwards</h2>
            <p className="m-0 max-w-[520px] flex-[1_1_360px] text-[18px] leading-[1.6] text-ink-soft">
              Feedback from leaders who joined roundtables we ran for our clients.
            </p>
          </div>
          <div className="flex flex-wrap items-start gap-x-8 gap-y-10">
            {TESTIMONIAL_GROUPS.map((group) => (
              <div key={`${group.host}-${group.city}`} className="min-w-0 flex-[1_1_230px]">
                <h3 className="m-0 border-t-2 border-ink py-4 text-[20px] font-bold leading-[1.3] tracking-[-0.01em]">
                  {group.host} <span className="font-medium text-[#5E6672]">{group.city}</span>
                </h3>
                {group.quotes.map((quote) => (
                  <figure key={quote.name} className="m-0 flex flex-col gap-3 border-t border-line py-5">
                    <blockquote className={cn("m-0 text-[17px] leading-[1.5]", quote.text ? "text-ink" : "text-[#5E6672]")}>
                      {quote.text ? `“${quote.text}”` : "[Testimonial to come]"}
                    </blockquote>
                    <figcaption className="flex items-center gap-2 text-[14px] font-semibold text-ink-soft">
                      <Dash />
                      {quote.name}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-14 gap-y-5 border-t border-line pt-10">
          <span className="text-[15px] font-semibold text-[#5E6672]">We have run roundtables for</span>
          {CLIENT_LOGOS.map((logo) => (
            <img
              key={logo.alt}
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              decoding="async"
              className={cn("block w-auto", logo.className)}
            />
          ))}
        </div>
      </div>
    </section>

    {/* Themes */}
    <section id="themes" className={cn(pageX, sectionY, "bg-[#F2F5F8]")}>
      <div className={cn(column, "flex flex-col gap-10")}>
        <div className="flex max-w-[720px] flex-col gap-4">
          <h2 className={h2Class}>{THEMES.length} themes for 2027, picked from what GCC leaders are working on</h2>
          <p className={ledeClass}>
            Choose a track to see each theme, who would be in the room and the cities where it can run.
          </p>
        </div>
        <ThemeExplorer themes={THEMES.map(toThemeRow)} />
      </div>
    </section>

    {/* Closing call to action */}
    <section className={cn(pageX, sectionY)}>
      <div className={cn(column, "flex flex-wrap gap-6")}>
        <CtaCard
          id="host"
          surface="subtle"
          eyebrow="For companies that sell to GCCs"
          title="Host a roundtable"
          body="Tell us the leaders you want to meet. We will come back with themes, cities and a plan."
        >
          <FormButton form="host" arrow>
            Send a host enquiry
          </FormButton>
        </CtaCard>
        <CtaCard
          id="join"
          surface="subtle"
          eyebrow="For GCC leaders"
          title="Join a room of peers"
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

export default GccConnect;
