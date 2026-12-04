import type { ReactNode } from "react";
import { CalSchedulingButton } from "@/components/CalSchedulingButton";
import { ArrowIcon, CtaCard, column, gcButtonClass, sectionY, type GcButtonStyle } from "@/components/gcc-connect/ui";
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
 */
export const ScheduleCallSection = ({ surface = "white" }: { surface?: "white" | "subtle" }) => (
  <section className={cn(sectionY, surface === "subtle" && "bg-[#F2F5F8]")}>
    <div className={column}>
      <CtaCard
        id="talk"
        surface={surface === "white" ? "subtle" : "white"}
        eyebrow="Not sure where to start?"
        title="Need a custom theme, or not sure which room fits?"
        body="Schedule a call with us. We will talk through what you have in mind and shape a roundtable around it."
      >
        <ScheduleCallButton />
      </CtaCard>
    </div>
  </section>
);
