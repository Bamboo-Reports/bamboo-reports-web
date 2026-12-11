"use client";

import * as Select from "@radix-ui/react-select";
import { Fragment } from "react";
import { cn, keepShortHyphens } from "@/lib/utils";

/** A run of options, under a heading when there is more than one run. */
export type OptionGroup = { label?: string; options: string[] };

type GccSelectProps = {
  id: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  groups: OptionGroup[];
  invalid?: boolean;
  describedBy?: string;
  /** The field's own classes, so the trigger matches the inputs beside it. */
  className: string;
};

const triggerClass = "flex min-w-0 cursor-pointer items-center justify-between gap-3 text-left";

const menuClass = cn(
  "z-[60] flex max-h-[min(360px,var(--radix-select-content-available-height))] min-w-[var(--radix-select-trigger-width)] max-w-[calc(100vw-32px)] flex-col overflow-hidden",
  // As the site header's menus.
  "rounded-lg border border-line bg-background font-sans text-ink shadow-xl shadow-black/10",
  "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
);

const itemClass = cn(
  "relative flex min-h-10 cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-9 text-base leading-snug outline-none",
  "data-[highlighted]:bg-surface-subtle data-[state=checked]:font-semibold",
);

const groupLabelClass = "px-3 pb-1 pt-3 text-sm font-semibold text-ink-muted";
const separatorClass = "mx-1 my-1.5 h-px bg-line";

const Chevron = () => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="flex-none text-ink-soft"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const Tick = () => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/**
 * A dropdown drawn in the site's style instead of the browser's own menu.
 * Radix Select keeps it usable from the keyboard and by screen readers.
 * Options come in groups; a group's label shows as a heading.
 */
const GccSelect = ({
  id,
  value,
  onValueChange,
  placeholder,
  groups,
  invalid,
  describedBy,
  className,
}: GccSelectProps) => (
  // Always controlled: an empty value shows the placeholder. Passing undefined
  // instead would hand the select back its own memory of the last pick, so a
  // cleared city would still show the old one.
  <Select.Root value={value} onValueChange={onValueChange}>
    <Select.Trigger
      id={id}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      className={cn(className, triggerClass, "data-[placeholder]:text-ink-muted")}
    >
      <span className="line-clamp-3 min-w-0 flex-1">
        <Select.Value placeholder={placeholder} />
      </span>
      <Select.Icon asChild>
        <Chevron />
      </Select.Icon>
    </Select.Trigger>
    <Select.Portal>
      <Select.Content
        position="popper"
        sideOffset={6}
        className={menuClass}
      >
        <Select.Viewport className="p-1.5">
          {groups.map((group, index) => (
            <Fragment key={group.label ?? index}>
              {index > 0 ? <Select.Separator className={separatorClass} /> : null}
              <Select.Group>
                {group.label ? <Select.Label className={groupLabelClass}>{group.label}</Select.Label> : null}
                {group.options.map((option) => (
                  <Select.Item key={option} value={option} className={itemClass}>
                    <Select.ItemText>{keepShortHyphens(option)}</Select.ItemText>
                    <Select.ItemIndicator className="absolute right-3 inline-flex text-primary">
                      <Tick />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Group>
            </Fragment>
          ))}
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
);

export default GccSelect;
