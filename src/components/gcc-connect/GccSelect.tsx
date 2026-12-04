"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Select from "@radix-ui/react-select";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

/** A run of options, under a heading when there is more than one run. */
export type OptionGroup = { label?: string; options: string[] };

type BaseProps = {
  id: string;
  placeholder: string;
  groups: OptionGroup[];
  invalid?: boolean;
  describedBy?: string;
  /** The field's own classes, so the trigger matches the inputs beside it. */
  className: string;
};

const triggerClass = "flex min-w-0 cursor-pointer items-center justify-between gap-3 text-left";

const menuClass = cn(
  "z-[60] max-h-[min(360px,var(--available-height))] min-w-[var(--trigger-width)] max-w-[calc(100vw-32px)]",
  "rounded-[12px] border border-[#C5CED8] bg-white font-sans text-ink shadow-[0_12px_32px_rgba(16,24,40,0.14)]",
  "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
);

const itemClass = cn(
  "relative flex min-h-10 cursor-pointer select-none items-center rounded-[8px] py-2 pl-3 pr-9 text-base leading-snug outline-none",
  "data-[highlighted]:bg-[#F2F5F8] data-[state=checked]:font-semibold",
);

const groupLabelClass = "px-3 pb-1 pt-3 text-sm font-semibold text-[#5E6672]";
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
 * Radix Select keeps it usable from the keyboard and by screen readers, and
 * its menu is portalled, so it opens above the form dialog too.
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
}: BaseProps & { value: string; onValueChange: (value: string) => void }) => (
  <Select.Root value={value || undefined} onValueChange={onValueChange}>
    <Select.Trigger
      id={id}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      className={cn(className, triggerClass, "data-[placeholder]:text-[#5E6672]")}
    >
      <span className="min-w-0 flex-1 truncate">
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
        className={cn(
          menuClass,
          "flex flex-col overflow-hidden",
          "[--available-height:var(--radix-select-content-available-height)] [--trigger-width:var(--radix-select-trigger-width)]",
        )}
      >
        <Select.Viewport className="p-1.5">
          {groups.map((group, index) => (
            <Fragment key={group.label ?? index}>
              {index > 0 ? <Select.Separator className={separatorClass} /> : null}
              <Select.Group>
                {group.label ? <Select.Label className={groupLabelClass}>{group.label}</Select.Label> : null}
                {group.options.map((option) => (
                  <Select.Item key={option} value={option} className={itemClass}>
                    <Select.ItemText>{option}</Select.ItemText>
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

/**
 * The same dropdown, for picking several options: each option is a checkbox
 * and the menu stays open while ticking. The trigger lists what is picked.
 */
export const GccMultiSelect = ({
  id,
  values,
  onValuesChange,
  placeholder,
  groups,
  invalid,
  describedBy,
  className,
}: BaseProps & { values: string[]; onValuesChange: (values: string[]) => void }) => {
  const toggle = (option: string, checked: boolean) =>
    onValuesChange(checked ? [...values, option] : values.filter((value) => value !== option));

  return (
    // Modal, so inside the form dialog its focus trap hands over to the menu while it is open.
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        id={id}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={cn(className, triggerClass, values.length ? "" : "text-[#5E6672]")}
      >
        <span className="min-w-0 flex-1 truncate">
          {values.length === 0 ? placeholder : values.length === 1 ? values[0] : `${values.length} picked: ${values.join(", ")}`}
        </span>
        <Chevron />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={6}
          className={cn(
            menuClass,
            "overflow-y-auto overscroll-contain p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "[--available-height:var(--radix-dropdown-menu-content-available-height)] [--trigger-width:var(--radix-dropdown-menu-trigger-width)]",
          )}
        >
          {groups.map((group, index) => (
            <Fragment key={group.label ?? index}>
              {index > 0 ? <DropdownMenu.Separator className={separatorClass} /> : null}
              <DropdownMenu.Group>
                {group.label ? <DropdownMenu.Label className={groupLabelClass}>{group.label}</DropdownMenu.Label> : null}
                {group.options.map((option) => (
                  <DropdownMenu.CheckboxItem
                    key={option}
                    checked={values.includes(option)}
                    onCheckedChange={(checked) => toggle(option, checked)}
                    // Keep the menu open, so several can be ticked in one go.
                    onSelect={(event) => event.preventDefault()}
                    className={itemClass}
                  >
                    {option}
                    <DropdownMenu.ItemIndicator className="absolute right-3 inline-flex text-primary">
                      <Tick />
                    </DropdownMenu.ItemIndicator>
                  </DropdownMenu.CheckboxItem>
                ))}
              </DropdownMenu.Group>
            </Fragment>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default GccSelect;
