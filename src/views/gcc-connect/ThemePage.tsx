import Link from "next/link";
import GccConnectForm from "@/components/gcc-connect/GccConnectForm";
import GccConnectShell from "@/components/gcc-connect/GccConnectShell";
import PastRoundtable from "@/components/gcc-connect/PastRoundtable";
import { ScheduleCallSection } from "@/components/gcc-connect/ScheduleCall";
import StructuredData from "@/components/StructuredData";
import { SITE_URL, themePath } from "@/lib/seo";
import { THEME_OPTIONS } from "@/components/gcc-connect/theme-options";
import {
  FORMATS_HREF,
  GCC_CONNECT_PATH,
  THEMES_HREF,
  type Theme,
} from "@/components/gcc-connect/content";
import { THEME_ART } from "@/components/gcc-connect/theme-art";
import { THEMES } from "@/components/gcc-connect/themes";
import {
  GcButton,
  HeroBreadcrumb,
  MetaStrip,
  ThemeList,
  Timeline,
  column,
  Eyebrow,
  eyebrowClass,
  focusRing,
  h1Base,
  h2Class,
  heroHighlight,
  ledeClass,
  pageX,
  sectionY,
  toThemeRow,
  type TimelineStep,
} from "@/components/gcc-connect/ui";
import { cn, keepShortHyphens } from "@/lib/utils";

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

// The site's display-sm curve, topping out at 52px instead of 60px.
const smallerHeadline = "text-[clamp(2rem,1.45rem+2.5vw,3.25rem)] leading-[1.04] tracking-[-0.03em]";

const formCard = "flex min-w-0 flex-[1_1_400px] flex-col gap-4 rounded-lg p-6 sm:p-8";
const formTitle = "text-title font-bold leading-[1.15] tracking-[-0.02em]";

/** One theme page. Every theme renders through this template from its entry in THEMES. */
const ThemePage = ({ theme }: { theme: Theme }) => {
  const related = THEMES.filter((entry) => entry.track === theme.track && entry.slug !== theme.slug);
  const art = THEME_ART[theme.slug];

  return (
    <GccConnectShell>
      <StructuredData
        type="breadcrumb"
        data={{
          items: [
            { name: "GCC Connect", url: `${SITE_URL}${GCC_CONNECT_PATH}` },
            { name: theme.title, url: `${SITE_URL}${themePath(theme)}` },
          ],
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-neutral-900 text-white">
        {art ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 560 460"
            className="absolute right-[5vw] top-1/2 h-auto w-[min(44vw,560px)] -translate-y-1/2 max-[760px]:hidden"
            // Static artwork from the design export (theme-art.ts), not user input.
            dangerouslySetInnerHTML={{ __html: art }}
          />
        ) : null}
        <div className={cn(pageX, "relative py-20 sm:py-24")}>
          <div className={column}>
            <div className="flex max-w-[700px] flex-col gap-5">
              <HeroBreadcrumb
                items={[
                  { label: "GCC Connect", href: GCC_CONNECT_PATH },
                  { label: "2027 themes", href: THEMES_HREF },
                  { label: theme.track },
                ]}
              />
              <h1
                // Longer titles are drawn a step smaller in the design (52px, not 60px at full width).
                className={cn(h1Base, theme.headline.size >= 60 ? "text-display-sm" : smallerHeadline)}
                style={{ maxWidth: theme.headline.maxWidth }}
              >
                {theme.titleLead}
                <span className={heroHighlight}>{theme.titleHighlight}</span>
              </h1>
              <p className="m-0 max-w-[580px] text-lg leading-[1.55] text-white/90">{keepShortHyphens(theme.intro)}</p>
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
          { label: "Who attends", value: theme.roomFull },
          { label: "Cities", value: theme.cities },
          { label: "Dates", value: theme.dates },
        ]}
      />

      {/* Real photos from a past roundtable, so the upcoming theme reads as a real room */}
      <PastRoundtable themeIndex={THEMES.findIndex((entry) => entry.slug === theme.slug)} />

      {/* What we will talk about, and the RSVP form */}
      <section id="agenda" className={cn(pageX, sectionY)}>
        <div className={cn(column, "flex flex-wrap items-start gap-x-16 gap-y-14")}>
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Eyebrow>The agenda</Eyebrow>
              <h2 className={h2Class}>What we will talk about</h2>
            </div>
            <ul className="m-0 list-none border-b border-line-strong p-0">
              {theme.questions.map((item) => (
                <li key={item.question} className="border-t border-line-strong py-7">
                  <h3 className="m-0 text-title font-semibold leading-[1.25] tracking-[-0.015em]">{item.question}</h3>
                  <p className="m-0 mt-2 text-base leading-[1.6] text-ink-soft">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div id="rsvp" className={cn(formCard, "bg-surface-subtle")}>
            <div className="flex flex-col gap-2">
              <Eyebrow>For GCC leaders</Eyebrow>
              <h2 className={formTitle}>RSVP for this theme</h2>
              <p className="m-0 text-base leading-[1.6] text-ink-soft">
                Seats are by invitation. Tell us who you are and we will confirm when a room is set in your city.
              </p>
            </div>
            <GccConnectForm form="rsvp" themeOptions={THEME_OPTIONS} currentTheme={theme.title} themeCities={theme.cities} />
            <p className="m-0 text-sm leading-[1.6] text-ink-muted">
              We use your details only to invite you to GCC Connect roundtables.
            </p>
          </div>
        </div>
      </section>

      {/* Host this room, and the host enquiry form */}
      <section id="host" className={cn(pageX, sectionY, "bg-surface-subtle")}>
        <div className={cn(column, "flex flex-wrap items-start gap-x-16 gap-y-14")}>
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-10">
            <div className="flex flex-col items-start gap-4">
              <Eyebrow className="self-stretch">For companies that sell to GCCs</Eyebrow>
              <h2 className={h2Class}>Host this room</h2>
              <p className={cn(ledeClass, "max-w-[560px]")}>{theme.hostPitch}</p>
              <GcButton href={FORMATS_HREF} variant="outline" arrow className="mt-2">
                Compare the engagement models
              </GcButton>
            </div>
            <div className="flex flex-col gap-6 border-t border-line-strong pt-8">
              <div className={eyebrowClass}>Five weeks from agreement to the roundtable</div>
              <Timeline steps={HOST_STEPS} rule="bg-line-strong" gap="pb-7" />
            </div>
          </div>

          <div className={cn(formCard, "bg-white")}>
            <h2 className={formTitle}>Send a host enquiry</h2>
            <GccConnectForm form="host" themeOptions={THEME_OPTIONS} currentTheme={theme.title} themeCities={theme.cities} />
          </div>
        </div>
      </section>

      {/* More themes in the same track */}
      {related.length > 0 ? (
        <section className={cn(pageX, sectionY)}>
          <div className={cn(column, "flex flex-col gap-8")}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-4">
                <Eyebrow>2027 themes</Eyebrow>
                <h2 className={h2Class}>More {theme.track} themes</h2>
              </div>
              <Link
                href={THEMES_HREF}
                className={cn("py-3 text-base font-semibold text-primary no-underline hover:text-primary-hover", focusRing)}
              >
                See all {THEMES.length} themes
              </Link>
            </div>
            <ThemeList themes={related.map(toThemeRow)} className="border-b border-t-2 border-b-line-strong border-t-ink" />
          </div>
        </section>
      ) : null}

      <ScheduleCallSection surface="subtle" />
    </GccConnectShell>
  );
};

export default ThemePage;
