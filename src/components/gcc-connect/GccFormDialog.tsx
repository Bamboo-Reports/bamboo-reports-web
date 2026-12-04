"use client";

import type { RefObject } from "react";
import GccConnectForm from "@/components/gcc-connect/GccConnectForm";
import { GCC_FORMS, type GccForm, type ThemeOption } from "@/components/gcc-connect/content";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type GccFormDialogProps = {
  form: GccForm;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Changes on every open so the form always starts fresh. */
  formKey: number;
  /** Element to return focus to when the dialog closes. */
  openerRef: RefObject<HTMLElement | null>;
  themeOptions: ThemeOption[];
};

/** The host or RSVP form in a dialog. Loaded on demand by GccFormsProvider. */
const GccFormDialog = ({ form, open, onOpenChange, formKey, openerRef, themeOptions }: GccFormDialogProps) => {
  const { heading, lede } = GCC_FORMS[form];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-modal="true"
        // Scrolls when the form is taller than the window, without a scrollbar gutter down its right edge.
        className="max-h-[95vh] w-[95vw] max-w-[560px] gap-0 overflow-y-auto overscroll-contain border border-line [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-white p-0 font-sans shadow-2xl"
        onCloseAutoFocus={(event) => {
          // Return focus to the button that opened the form.
          if (!openerRef.current) return;
          event.preventDefault();
          const opener = openerRef.current;
          openerRef.current = null;
          window.setTimeout(() => {
            if (opener.isConnected && !document.querySelector('[role="dialog"]')) {
              opener.focus({ preventScroll: true });
            }
          }, 250);
        }}
      >
        <DialogHeader className="space-y-2 border-b border-line px-6 pb-5 pt-6 text-left sm:px-8 sm:text-left">
          <p className="text-sm font-semibold text-[#5E6672]">GCC Connect</p>
          <DialogTitle className="text-title font-bold leading-[1.15] tracking-[-0.02em] text-ink">{heading}</DialogTitle>
          <DialogDescription className="text-base leading-[1.6] text-ink-soft">{lede}</DialogDescription>
        </DialogHeader>
        <div className="min-w-0 px-6 py-6 sm:px-8">
          <GccConnectForm key={formKey} form={form} themeOptions={themeOptions} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GccFormDialog;
