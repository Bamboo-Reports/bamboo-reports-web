"use client";

import dynamic from "next/dynamic";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import type { GccForm, ThemeOption } from "@/components/gcc-connect/content";
import { ArrowIcon, gcButtonClass, type GcButtonStyle } from "@/components/gcc-connect/ui";

const GccFormDialog = dynamic(() => import("@/components/gcc-connect/GccFormDialog"), { ssr: false });

const GccFormsContext = createContext<((form: GccForm) => void) | undefined>(undefined);

const useOpenGccForm = () => {
  const open = useContext(GccFormsContext);
  if (!open) throw new Error("useOpenGccForm must be used within GccFormsProvider");
  return open;
};

/** Lets any button on a GCC Connect page open the host or RSVP form in a dialog. */
export const GccFormsProvider = ({ themeOptions, children }: { themeOptions: ThemeOption[]; children: ReactNode }) => {
  const [form, setForm] = useState<GccForm>("host");
  const [isOpen, setIsOpen] = useState(false);
  // Bumped on every open so the form always starts fresh.
  const [openCount, setOpenCount] = useState(0);
  const openerRef = useRef<HTMLElement | null>(null);

  const openForm = (next: GccForm) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setForm(next);
    setOpenCount((count) => count + 1);
    setIsOpen(true);
  };

  return (
    <GccFormsContext.Provider value={openForm}>
      {children}
      {/* Mounted on first open, so the dialog and form code only load when asked for. */}
      {openCount > 0 ? (
        <GccFormDialog form={form} open={isOpen} onOpenChange={setIsOpen} formKey={openCount} openerRef={openerRef} themeOptions={themeOptions} />
      ) : null}
    </GccFormsContext.Provider>
  );
};

type FormButtonProps = GcButtonStyle & {
  form: GccForm;
  arrow?: boolean;
  className?: string;
  /** Drop the pill styling and use only `className`, e.g. for a text link in the bar. */
  plain?: boolean;
  children: ReactNode;
};

/** A button that opens the host or RSVP form. Pill-styled unless `plain`. */
export const FormButton = ({ form, variant, size, arrow = false, plain = false, className, children }: FormButtonProps) => {
  const openForm = useOpenGccForm();
  return (
    <button
      type="button"
      onClick={() => openForm(form)}
      className={plain ? className : gcButtonClass({ variant, size, className })}
    >
      {children}
      {arrow ? <ArrowIcon /> : null}
    </button>
  );
};
