import type { ReactNode } from "react";
import { CalSchedulingButton } from "@/components/CalSchedulingButton";
import { ArrowIcon, Eyebrow, column, gcButtonClass, sectionY, type GcButtonStyle } from "@/components/gcc-connect/ui";
import { cn } from "@/lib/utils";

/** A pill button that opens the site's Cal.com scheduler. */
export const ScheduleCallButton = ({
  variant,
  size,
  className,
  children = "Schedule a call",
}: GcButtonStyle & { className?: string; children?: ReactNode }) => (
  <CalSchedulingButton className={gcButtonClass({ variant, size, className })}>
    {children}
    <ArrowIcon />
  </CalSchedulingButton>
);

/**
 * The closing call to action on pages without forms of their own: for anyone
 * unsure which room fits or after a theme of their own. Opens the scheduler.
 * The card sits on the other surface from its section.
 */
export const ScheduleCallSection = ({ surface = "white" }: { surface?: "white" | "subtle" }) => (
  <section className={cn(sectionY, surface === "subtle" && "bg-surface-subtle")}>
    <div className={column}>
      <div
        id="talk"
        className={cn(
          "grid items-end gap-x-12 gap-y-8 rounded-lg p-8 sm:p-10 md:grid-cols-[minmax(0,1fr)_auto]",
          surface === "white" ? "bg-surface-subtle" : "bg-white",
        )}
      >
        <div className="flex max-w-[640px] flex-col gap-4">
          <Eyebrow>Talk to us</Eyebrow>
          <h2 className="m-0 text-balance text-figure-sm font-display-soft text-ink">
            Not sure which room fits, or want a theme of your own?
          </h2>
          <p className="m-0 text-lg leading-relaxed text-ink-soft">
            Book a 30-minute call. Tell us the leaders you want to meet and we will shape a roundtable around them.
          </p>
        </div>
        <ScheduleCallButton size="lg" className="justify-self-start" />
      </div>
    </div>
  </section>
);
