"use client";

import * as Select from "@radix-ui/react-select";
import { cn } from "@/lib/utils";

type GccSelectProps = {
  id: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  options: string[];
  invalid?: boolean;
  describedBy?: string;
  className: string;
};

/**
 * A dropdown drawn in the site's style instead of the browser's own menu.
 * Radix Select keeps it usable from the keyboard and by screen readers, and
 * its menu is portalled, so it opens above the form dialog too.
 */
const GccSelect = ({ id, value, onValueChange, placeholder, options, invalid, describedBy, className }: GccSelectProps) => (
  <Select.Root value={value || undefined} onValueChange={onValueChange}>
    <Select.Trigger
      id={id}
      aria-invalid={invalid}
      aria-describedby={describedBy}
      className={cn(className, "flex cursor-pointer items-center justify-between gap-3 text-left data-[placeholder]:text-[#5E6672]")}
    >
      <span className="truncate">
        <Select.Value placeholder={placeholder} />
      </span>
      <Select.Icon asChild>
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
      </Select.Icon>
    </Select.Trigger>
    <Select.Portal>
      <Select.Content
        position="popper"
        sideOffset={6}
        className={cn(
          "z-[60] max-h-[min(320px,var(--radix-select-content-available-height))] min-w-[var(--radix-select-trigger-width)] max-w-[calc(100vw-32px)] overflow-hidden",
          "rounded-[12px] border border-[#C5CED8] bg-white font-sans text-ink shadow-[0_12px_32px_rgba(16,24,40,0.14)]",
          "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
        )}
      >
        <Select.Viewport className="p-1.5">
          {options.map((option) => (
            <Select.Item
              key={option}
              value={option}
              className={cn(
                "relative flex min-h-10 cursor-pointer select-none items-center rounded-[8px] py-2 pl-3 pr-9 text-base outline-none",
                "data-[highlighted]:bg-[#F2F5F8] data-[state=checked]:font-semibold",
              )}
            >
              <Select.ItemText>{option}</Select.ItemText>
              <Select.ItemIndicator className="absolute right-3 inline-flex text-primary">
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
              </Select.ItemIndicator>
            </Select.Item>
          ))}
        </Select.Viewport>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
);

export default GccSelect;
