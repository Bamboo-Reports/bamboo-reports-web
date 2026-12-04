import Link from "next/link";
import type { ComponentType } from "react";
import GccConnectShell from "@/components/gcc-connect/GccConnectShell";
import {
  FORMATS_HREF,
  GCC_CONNECT_EMAIL,
  GCC_CONNECT_PATH,
  THEMES,
  THEMES_HREF,
} from "@/components/gcc-connect/content";
import {
  Dash,
  FormPlaceholder,
  GcButton,
  HeroBreadcrumb,
  MetaStrip,
  ThemeTable,
  Timeline,
  column,
  eyebrowClass,
  focusRing,
  h1Class,
  h2Class,
  heroHighlight,
  ledeClass,
  pageX,
  sectionY,
  type TimelineStep,
} from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

/** Everything a theme page needs beyond its row in THEMES. */
export type ThemeDetail = {
  /** Matches the slug on the theme's entry in THEMES. */
  slug: string;
  /** The headline is split so its second half can carry the orange highlight. */
  titleLead: string;
  titleHighlight: string;
  intro: string;
  /** Hero artwork, shown beside the headline on desktop. */
  Art?: ComponentType<{ className?: string }>;
  /** Longer form of who is in the room, for the strip under the hero. */
  room: string;
  dates: string;
  questions: { question: string; detail: string }[];
  quote?: { text: string; name: string; context: string };
  hostPitch: string;
};

const HOST_STEPS: TimelineStep[] = [
  { label: "Week 1", title: "Agree the plan", body: "Theme, city, date and the accounts you want at the table." },
  {
    label: "Weeks 1 to 5",
    title: "Build the guest list",
    body: "Every leader is picked and checked against the theme, then invited and confirmed.",
  },
  {
    label: "Week 5",
    title: "The roundtable",
    body: "You join the conversation. Afterwards you get the summary, the feedback and the list of who attended.",
    highlight: true,
  },
];

const formCard = "flex min-w-0 flex-[1_1_400px] flex-col gap-4 rounded-[24px] p-10 max-[760px]:!p-7";
const formTitle = "text-[28px] font-bold leading-[1.15] tracking-[-0.02em]";

const ThemePage = ({ theme }: { theme: ThemeDetail }) => {
  const summary = THEMES.find((entry) => entry.slug === theme.slug);
  if (!summary) throw new Error(`No THEMES entry for theme slug "${theme.slug}"`);
  const related = THEMES.filter((entry) => entry.track === summary.track && entry !== summary);
  const { Art } = theme;

  return (
    <GccConnectShell active="themes">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#171717] text-white">
        {Art ? (
          <Art className="absolute right-[5vw] top-1/2 h-auto w-[min(44vw,560px)] -translate-y-1/2 max-[760px]:hidden" />
        ) : null}
        <div className={cn(pageX, "relative pb-[112px] pt-24 max-[760px]:!pb-[72px] max-[760px]:!pt-16")}>
          <div className={column}>
            <div className="flex max-w-[700px] flex-col gap-5">
              <HeroBreadcrumb
                items={[
                  { label: "GCC Connect", href: GCC_CONNECT_PATH },
                  { label: "2027 themes", href: THEMES_HREF },
                  { label: summary.track },
                ]}
              />
              <h1 className={cn(h1Class, "text-[60px]")}>
                {theme.titleLead}
                <span className={heroHighlight}>{theme.titleHighlight}</span>
              </h1>
              <p className="m-0 max-w-[580px] text-[20px] leading-[1.55] text-[#E4E7EB]">{theme.intro}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <GcButton href="#host" size="lg" arrow>
                  Host this room
                </GcButton>
                <GcButton href="#rsvp" variant="outlineLight" size="lg">
                  RSVP as a GCC leader
                </GcButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MetaStrip
        items={[
          { label: "In the room", value: theme.room },
          { label: "Cities", value: summary.cities },
          { label: "Dates", value: theme.dates },
        ]}
      />

      {/* What we will talk about, and the RSVP form */}
      <section id="talk" className={cn(pageX, sectionY)}>
        <div className={cn(column, "flex flex-wrap items-start gap-x-[72px] gap-y-14")}>
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-8">
            <h2 className={h2Class}>What we will talk about</h2>
            <ul className="m-0 list-none border-b border-[#C5CED8] p-0">
              {theme.questions.map((item) => (
                <li key={item.question} className="border-t border-[#C5CED8] py-7">
                  <h3 className="m-0 text-[26px] font-semibold leading-[1.25] tracking-[-0.015em]">{item.question}</h3>
                  <p className="m-0 mt-2 text-[18px] leading-[1.6] text-ink-soft">{item.detail}</p>
                </li>
              ))}
            </ul>
            {theme.quote ? (
              <figure className="m-0 mt-4 flex max-w-[600px] flex-col gap-3">
                <blockquote className="m-0 text-[22px] font-semibold leading-[1.4] tracking-[-0.01em] text-ink">
                  “{theme.quote.text}”
                </blockquote>
                <figcaption className="flex items-start gap-2 text-[15px] text-ink-soft">
                  <Dash className="mt-2.5" />
                  <span>
                    <strong className="text-ink">{theme.quote.name}</strong>, {theme.quote.context}
                  </span>
                </figcaption>
              </figure>
            ) : null}
          </div>

          <div id="rsvp" className={cn(formCard, "bg-[#F2F5F8]")}>
            <div className="flex flex-col gap-2">
              <div className={eyebrowClass}>For GCC leaders</div>
              <h2 className={formTitle}>RSVP for this theme</h2>
              <p className="m-0 text-[16px] leading-[1.6] text-ink-soft">
                Seats are by invitation. Tell us who you are and we will confirm when a room is set in your city.
              </p>
            </div>
            <FormPlaceholder label="RSVP form" minHeight="460px" />
            <p className="m-0 text-[14px] leading-[1.6] text-[#5E6672]">
              We use your details only to invite you to GCC Connect roundtables.
            </p>
          </div>
        </div>
      </section>

      {/* Host this room, and the host enquiry form */}
      <section id="host" className={cn(pageX, sectionY, "bg-[#F2F5F8]")}>
        <div className={cn(column, "flex flex-wrap items-center gap-x-[72px] gap-y-14")}>
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-10">
            <div className="flex flex-col items-start gap-4">
              <div className={eyebrowClass}>For companies that sell to GCCs</div>
              <h2 className={h2Class}>Host this room</h2>
              <p className={cn(ledeClass, "max-w-[560px]")}>{theme.hostPitch}</p>
              <GcButton href={FORMATS_HREF} variant="outline" arrow className="mt-2">
                Compare the three formats
              </GcButton>
            </div>
            <div className="flex flex-col gap-6 border-t border-[#C5CED8] pt-8">
              <div className={eyebrowClass}>Five weeks from agreement to the roundtable</div>
              <Timeline steps={HOST_STEPS} rule="bg-[#C5CED8]" gap="pb-7" />
            </div>
          </div>

          <div className={cn(formCard, "bg-white")}>
            <h2 className={formTitle}>Send a host enquiry</h2>
            <FormPlaceholder label="Host enquiry form" minHeight="560px" />
            <p className="m-0 text-[14px] leading-[1.6] text-[#5E6672]">
              Or write to{" "}
              <a href={`mailto:${GCC_CONNECT_EMAIL}`} className="text-primary hover:text-primary-hover">
                {GCC_CONNECT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* More themes in the same track */}
      {related.length > 0 ? (
        <section className={cn(pageX, sectionY)}>
          <div className={cn(column, "flex flex-col gap-8")}>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className={h2Class}>More {summary.track} themes</h2>
              <Link
                href={THEMES_HREF}
                className={cn("py-3 text-[17px] font-semibold text-primary no-underline hover:text-primary-hover", focusRing)}
              >
                See all {THEMES.length} themes
              </Link>
            </div>
            <ThemeTable themes={related} />
          </div>
        </section>
      ) : null}
    </GccConnectShell>
  );
};

export default ThemePage;
