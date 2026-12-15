"use client";

import { RiCheckLine } from "@remixicon/react";
import { useId, useState } from "react";
import { OrderTrigger } from "@/components/reports/ReportOrder";
import SampleViewer from "@/components/reports/SampleViewer";
import { cn } from "@/lib/utils";

export type PickerPackage = {
  name: string;
  price: string;
  cta: string;
  popular: boolean;
  /** Badge text in place of "Most popular". */
  badge?: string;
  /** What the package includes, listed under the row while it is chosen. A
   * package with none has a row that does not open. */
  items: string[];
};

/**
 * The order panel's package choice: one row per package with its price, and a
 * button that opens the order form with the chosen package already picked.
 * The chosen row opens to list what the package includes. Must sit inside a
 * ReportOrderProvider.
 */
const PackagePicker = ({
  packages,
  defaultPackage,
  note,
  sample,
}: {
  packages: PickerPackage[];
  defaultPackage: string;
  /** Small print under the order button, such as the currency. */
  note?: string;
  /** A free sample report, shown in a viewer on the page. */
  sample?: { src: string; title: string };
}) => {
  const uid = useId();
  const [chosenName, setChosenName] = useState(defaultPackage);
  const chosen = packages.find((pack) => pack.name === chosenName) ?? packages[0];

  return (
    <div>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-navy">Package</legend>
        <div className="grid gap-2">
          {packages.map((pack, index) => {
            const isChosen = pack.name === chosen.name;
            const hasItems = pack.items.length > 0;
            const listId = `${uid}-includes-${index}`;
            return (
              <div
                key={pack.name}
                className={cn(
                  "rounded-lg border transition-colors",
                  "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary has-[:focus-visible]:ring-offset-2",
                  isChosen ? "border-primary bg-primary/5" : "border-primary/20 hover:border-primary/50",
                )}
              >
                <label className="grid cursor-pointer grid-cols-[1rem_minmax(0,1fr)_auto] items-center gap-3 px-3.5 py-3">
                  <input
                    type="radio"
                    name={`${uid}-package`}
                    value={pack.name}
                    checked={isChosen}
                    onChange={() => setChosenName(pack.name)}
                    aria-describedby={isChosen && hasItems ? listId : undefined}
                    className="sr-only"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "grid h-4 w-4 place-items-center rounded-full border-[1.5px]",
                      isChosen ? "border-primary" : "border-primary/50",
                    )}
                  >
                    {isChosen ? <span className="h-2 w-2 rounded-full bg-primary" /> : null}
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
                {/* The chosen row opens from 0fr to 1fr. A closed row's list is
                    inert, so it is neither read out nor focusable. */}
                {hasItems ? (
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
                      isChosen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                    inert={!isChosen}
                  >
                    <div className="overflow-hidden">
                      <ul id={listId} className="mx-3.5 mb-3 ml-[2.625rem] space-y-1.5 border-t border-primary/15 pt-3">
                        {pack.items.map((item) => (
                          <li key={item} className="flex gap-2.5 text-sm leading-snug text-muted-foreground">
                            <RiCheckLine aria-hidden className="mt-0.5 h-4 w-4 flex-none text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </fieldset>
      <OrderTrigger
        packageName={chosen.name}
        button={{ size: "lg" }}
        className="mt-4 w-full cursor-pointer font-semibold"
      >
        {chosen.cta}
      </OrderTrigger>
      {sample ? (
        <SampleViewer
          src={sample.src}
          title={sample.title}
          className="mt-3.5 inline-block cursor-pointer rounded-sm text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        />
      ) : null}
      {note ? <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{note}</p> : null}
    </div>
  );
};

export default PackagePicker;
