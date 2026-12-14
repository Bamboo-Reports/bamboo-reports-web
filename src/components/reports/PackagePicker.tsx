"use client";

import { useId, useState } from "react";
import { OrderTrigger } from "@/components/reports/ReportOrder";
import { cn } from "@/lib/utils";

export type PickerPackage = {
  name: string;
  price: string;
  cta: string;
  popular: boolean;
  /** Badge text in place of "Most popular". */
  badge?: string;
};

const linkClass =
  "inline-block rounded-sm text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";

/**
 * The order panel's package choice: one row per package with its price, and a
 * button that opens the order form with the chosen package already picked.
 * Must sit inside a ReportOrderProvider.
 */
const PackagePicker = ({
  packages,
  defaultPackage,
  compareHref,
  sampleHref,
}: {
  packages: PickerPackage[];
  defaultPackage: string;
  compareHref: string;
  /** A free sample report, opened in a new tab. */
  sampleHref?: string;
}) => {
  const uid = useId();
  const [chosenName, setChosenName] = useState(defaultPackage);
  const chosen = packages.find((pack) => pack.name === chosenName) ?? packages[0];

  return (
    <div>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-navy">Package</legend>
        <div className="grid gap-2">
          {packages.map((pack) => (
            <label
              key={pack.name}
              className={cn(
                "grid cursor-pointer grid-cols-[1rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border px-3.5 py-3 transition-colors",
                "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-2",
                pack.name === chosen.name ? "border-primary bg-primary/5" : "border-primary/20 hover:border-primary/50",
              )}
            >
              <input
                type="radio"
                name={`${uid}-package`}
                value={pack.name}
                checked={pack.name === chosen.name}
                onChange={() => setChosenName(pack.name)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  "grid h-4 w-4 place-items-center rounded-full border-[1.5px]",
                  pack.name === chosen.name ? "border-primary" : "border-primary/50",
                )}
              >
                {pack.name === chosen.name ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold leading-snug text-navy">{pack.name}</span>
                {pack.badge || pack.popular ? (
                  <span className="mt-1 inline-block rounded-full bg-accent px-2 py-px text-xs font-semibold text-navy">
                    {pack.badge ?? "Most popular"}
                  </span>
                ) : null}
              </span>
              <span className="text-right text-[17px] font-bold tabular-nums text-navy">{pack.price}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <OrderTrigger
        packageName={chosen.name}
        button={{ size: "lg" }}
        className="mt-4 w-full cursor-pointer font-semibold"
      >
        {chosen.cta}
      </OrderTrigger>
      <div className="mt-3.5 flex flex-col items-start gap-2">
        <a href={compareHref} className={linkClass}>
          Compare what each package includes
        </a>
        {sampleHref ? (
          <a href={sampleHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
            See a free sample report
          </a>
        ) : null}
      </div>
    </div>
  );
};

export default PackagePicker;
