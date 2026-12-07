import { RiArrowRightLine } from "@remixicon/react";
import type { ReactNode } from "react";
import { CalSchedulingButton } from "@/components/CalSchedulingButton";
import PageHero from "@/components/layout/PageHero";
import { Button, TrailingArrow } from "@/components/ui/button";

export const MarketingHero = ({
  eyebrow,
  title,
  description,
  backgroundImage,
  demoCta = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Path under public/ for hero artwork, e.g. "/hero-backgrounds/gcc-abm.png". */
  backgroundImage?: string;
  /**
   * Shows "Get a demo" under the lede. For the offer pages, where the visitor
   * should be able to act from the first screen, not only at the foot.
   */
  demoCta?: boolean;
}) => (
  <PageHero eyebrow={eyebrow} title={title} lede={description} backgroundImage={backgroundImage}>
    {demoCta ? (
      <div>
        <Button asChild size="lg" className="group w-full sm:w-auto">
          <CalSchedulingButton>
            Get a demo
            <TrailingArrow />
          </CalSchedulingButton>
        </Button>
      </div>
    ) : null}
  </PageHero>
);

export const SectionIntro = ({
  label,
  title,
  children,
}: {
  label?: string;
  title: ReactNode;
  children?: ReactNode;
}) => (
  <div>
    {label && <p className="text-sm font-semibold text-accent">{label}</p>}
    <h2 className={`${label ? "mt-3" : ""} text-3xl font-bold leading-tight md:text-4xl`}>
      {title}
    </h2>
    {children && (
      <div className="mt-4 max-w-6xl leading-relaxed text-muted-foreground md:text-lg">
        {children}
      </div>
    )}
  </div>
);

export const DemoCta = ({
  label,
  title,
  description,
}: {
  label?: string;
  title: ReactNode;
  description?: ReactNode;
}) => (
  <section className="border-y bg-navy px-4 py-12 text-white md:py-16">
    <div className="mx-auto grid max-w-7xl items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
      <div>
        {label && <p className="text-sm font-semibold text-accent">{label}</p>}
        <h2 className={`${label ? "mt-3" : ""} max-w-5xl text-3xl font-bold leading-tight md:text-4xl`}>
          {title}
        </h2>
        {description && (
          <div className="mt-4 max-w-5xl leading-relaxed text-white/75 md:text-lg">
            {description}
          </div>
        )}
      </div>
      <div>
        <Button
          asChild
          size="lg"
          className="w-full bg-white px-7 text-base font-semibold text-navy hover:bg-white/90 sm:w-auto"
        >
          <CalSchedulingButton>
            Get a demo
            <RiArrowRightLine className="h-4 w-4" aria-hidden />
          </CalSchedulingButton>
        </Button>
      </div>
    </div>
  </section>
);
