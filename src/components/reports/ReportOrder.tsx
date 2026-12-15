"use client";

import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import GccSelect from "@/components/gcc-connect/GccSelect";
import { buttonVariants } from "@/components/ui/button";
import { gcButtonClass, type GcButtonStyle } from "@/components/gcc-connect/ui";
import { submitToJotform } from "@/lib/jotformSubmit";
import { cn } from "@/lib/utils";

const POLICY_URL = "https://www.researchnxt.com/policy/";

/**
 * A package a visitor can order, and the exact option text the Jotform form
 * stores for it. reportCount caps how many companies the visitor can list,
 * where the form asks for them.
 */
export type OrderPackage = { name: string; price: string; jotformValue: string; reportCount?: number };

type OrderConfig = {
  /** The Jotform form the order goes to. */
  formId: string;
  /** Jotform field names, read from the hosted form. */
  fields: {
    firstName: string;
    lastName: string;
    company: string;
    email: string;
    phone: string;
    jobTitle: string;
    package: string;
    consent: string;
    /** Set it to ask which companies the reports are on. */
    companies?: string;
  };
  /** The consent checkbox's option text, as Jotform stores it. */
  consentValue: string;
  reportTitle: string;
  packages: OrderPackage[];
  /** Where to write if the form cannot be sent. */
  email: string;
};

const OrderContext = createContext<(packageName?: string) => void>(() => {});

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone: string;
  jobTitle: string;
  companies: string;
};
type Errors = Partial<Record<keyof Values | "consent", string>>;

const EMPTY: Values = { firstName: "", lastName: "", email: "", company: "", phone: "", jobTitle: "", companies: "" };

const companyLines = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

/** The company list's errors: one company at least, and no more than the package covers. */
const validateCompanies = (text: string, pack: OrderPackage): string | undefined => {
  if (!pack.reportCount) return undefined;
  const count = companyLines(text).length;
  if (count === 0) return "Enter at least one company.";
  if (count > pack.reportCount)
    return pack.reportCount === 1
      ? "A single report covers one company. Choose a pack for more."
      : `This package covers up to ${pack.reportCount} companies.`;
  return undefined;
};

const validate = (values: Values, consent: boolean): Errors => {
  const errors: Errors = {};
  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!values.email.trim()) errors.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.company.trim()) errors.company = "Enter your company name.";
  if (!values.phone.trim()) errors.phone = "Enter your phone number.";
  else if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number.";
  if (!values.jobTitle.trim()) errors.jobTitle = "Enter your job title.";
  if (!consent) errors.consent = "Please agree to the policy to continue.";
  return errors;
};

const controlClass = (invalid: boolean) =>
  cn(
    "min-h-12 w-full rounded-md border bg-white px-4 py-3 text-base font-normal text-ink",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    invalid ? "border-destructive" : "border-line-strong",
  );

const pair = "flex flex-wrap gap-4 [&>*]:flex-[1_1_140px]";

/** "From $2,499" or "On request" as they read mid-sentence. */
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** The order form inside the dialog. Entries post to the report's Jotform form. */
const OrderForm = ({ config, initialPackage }: { config: OrderConfig; initialPackage: string }) => {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [values, setValues] = useState<Values>(EMPTY);
  const [packageName, setPackageName] = useState(initialPackage);
  // Ticked by default, as on the site's other forms; unticking blocks the order.
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const chosen = config.packages.find((pack) => pack.name === packageName) ?? config.packages[0];

  const field = (key: keyof Values, label: string, props: Record<string, string> = {}) => (
    <div className="flex min-w-0 flex-col gap-2">
      <label htmlFor={id(key)} className="text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id(key)}
        name={key}
        value={values[key]}
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          setValues((current) => ({ ...current, [key]: event.target.value }));
          if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
        }}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `${id(key)}-error` : undefined}
        className={controlClass(Boolean(errors[key]))}
        {...props}
      />
      {errors[key] ? (
        <p id={`${id(key)}-error`} className="m-0 text-sm leading-[1.5] text-destructive">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values, consent);
    if (config.fields.companies) {
      const companiesError = validateCompanies(values.companies, chosen);
      if (companiesError) found.companies = companiesError;
    }
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }
    setStatus("sending");
    try {
      // A page whose form is not set up yet fails here, so the visitor gets
      // the email fallback instead of a thank-you for an order that went nowhere.
      if (!config.formId) throw new Error("No order form");
      await submitToJotform(config.formId, {
        [config.fields.firstName]: values.firstName.trim(),
        [config.fields.lastName]: values.lastName.trim(),
        [config.fields.company]: values.company.trim(),
        [config.fields.email]: values.email.trim(),
        [config.fields.phone]: values.phone.trim(),
        [config.fields.jobTitle]: values.jobTitle.trim(),
        [config.fields.package]: chosen.jotformValue,
        [config.fields.consent]: config.consentValue,
        ...(config.fields.companies
          ? { [config.fields.companies]: companyLines(values.companies).join("\n") }
          : {}),
      });
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col gap-2">
        <p className="m-0 text-xl font-bold leading-[1.3] tracking-[-0.01em] text-ink">Thanks, {values.firstName.trim()}.</p>
        <p className="m-0 text-base leading-[1.6] text-ink-soft">
          We have received your selection: {chosen.name} ({lowerFirst(chosen.price)}). A
          member of our team will be in touch shortly to confirm the details and share the next steps.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex min-w-0 flex-col gap-2">
        <label htmlFor={id("package")} className="text-sm font-semibold text-ink">
          Package
        </label>
        {/* Options read as on the Jotform form: the package with its price. */}
        <GccSelect
          id={id("package")}
          value={chosen.jotformValue}
          onValueChange={(value) =>
            setPackageName(config.packages.find((pack) => pack.jotformValue === value)?.name ?? chosen.name)
          }
          placeholder="Choose a package"
          groups={[{ options: config.packages.map((pack) => pack.jotformValue) }]}
          className={controlClass(false)}
        />
      </div>

      <div className={pair}>
        {field("firstName", "First name", { autoComplete: "given-name" })}
        {field("lastName", "Last name", { autoComplete: "family-name" })}
      </div>
      {field("email", "Work email", { type: "email", inputMode: "email", autoComplete: "email" })}
      <div className={pair}>
        {field("company", "Company", { autoComplete: "organization" })}
        {field("jobTitle", "Job title", { autoComplete: "organization-title" })}
      </div>
      {field("phone", "Phone", { type: "tel", inputMode: "tel", autoComplete: "tel" })}

      {config.fields.companies ? (
        <div className="flex min-w-0 flex-col gap-2">
          <label htmlFor={id("companies")} className="text-sm font-semibold text-ink">
            Companies you want reports on
          </label>
          <p id={`${id("companies")}-hint`} className="m-0 text-sm leading-[1.5] text-ink-soft">
            {chosen.reportCount
              ? chosen.reportCount === 1
                ? "One company."
                : `One company per line, up to ${chosen.reportCount}.`
              : "One company per line. We will go through the full list on the call."}
          </p>
          <textarea
            id={id("companies")}
            name="companies"
            rows={Math.min(Math.max(chosen.reportCount ?? 5, 2), 10)}
            value={values.companies}
            onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
              setValues((current) => ({ ...current, companies: event.target.value }));
              if (errors.companies) setErrors((current) => ({ ...current, companies: undefined }));
            }}
            aria-invalid={Boolean(errors.companies)}
            aria-describedby={[`${id("companies")}-hint`, errors.companies && `${id("companies")}-error`]
              .filter(Boolean)
              .join(" ")}
            className={cn(controlClass(Boolean(errors.companies)), "resize-y")}
          />
          {errors.companies ? (
            <p id={`${id("companies")}-error`} className="m-0 text-sm leading-[1.5] text-destructive">
              {errors.companies}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label htmlFor={id("consent")} className="flex cursor-pointer items-start gap-3 text-sm leading-[1.5] text-ink-soft">
          <input
            id={id("consent")}
            type="checkbox"
            checked={consent}
            onChange={(event) => {
              setConsent(event.target.checked);
              if (errors.consent) setErrors((current) => ({ ...current, consent: undefined }));
            }}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[hsl(var(--primary))]"
          />
          <span>
            I agree to Research NXT&apos;s{" "}
            <a href={POLICY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:text-primary-hover">
              Policy T&amp;C
            </a>
          </span>
        </label>
        {errors.consent ? (
          <p id={`${id("consent")}-error`} className="m-0 text-sm text-destructive">
            {errors.consent}
          </p>
        ) : null}
      </div>

      {status === "failed" ? (
        <p role="alert" className="m-0 rounded-md bg-destructive/10 px-4 py-3 text-sm leading-[1.5] text-destructive">
          We couldn&apos;t send your order. Please try again, or write to{" "}
          <a href={`mailto:${config.email}`} className="font-semibold text-destructive underline">
            {config.email}
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className={gcButtonClass({
          variant: "blue",
          size: "lg",
          className: "mt-1 justify-center disabled:cursor-wait disabled:opacity-70",
        })}
      >
        {status === "sending" ? "Sending…" : "Order the report"}
      </button>
    </form>
  );
};

/**
 * Wraps a report page so any OrderButton on it opens the order dialog, with
 * that button's package already picked.
 */
export const ReportOrderProvider = ({ config, children }: { config: OrderConfig; children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [initialPackage, setInitialPackage] = useState(config.packages[0].name);
  // Changes on every open so the form always starts fresh.
  const [formKey, setFormKey] = useState(0);
  const openerRef = useRef<HTMLElement | null>(null);

  const openOrder = useCallback(
    (packageName?: string) => {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setInitialPackage(packageName ?? config.packages[0].name);
      setFormKey((key) => key + 1);
      setOpen(true);
    },
    [config.packages],
  );
  const value = useMemo(() => openOrder, [openOrder]);

  return (
    <OrderContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          aria-modal="true"
          tabIndex={-1}
          className="max-h-[95vh] w-[95vw] max-w-[520px] gap-0 overflow-y-auto border border-line bg-background p-0 shadow-2xl focus:outline-none"
          // Focus the dialog itself on open, not the first field: on a phone
          // that would open the package list or the keyboard straight away.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            (event.currentTarget as HTMLElement).focus();
          }}
          onCloseAutoFocus={(event) => {
            if (!openerRef.current) return;
            event.preventDefault();
            openerRef.current.focus({ preventScroll: true });
            openerRef.current = null;
          }}
        >
          {/* Named for screen readers only; the form needs no visible heading. */}
          <DialogHeader className="sr-only">
            <DialogTitle>Order the report</DialogTitle>
            <DialogDescription>{config.reportTitle}</DialogDescription>
          </DialogHeader>
          <div className="px-6 pb-6 pt-12 sm:px-8">
            <OrderForm key={formKey} config={config} initialPackage={initialPackage} />
          </div>
        </DialogContent>
      </Dialog>
    </OrderContext.Provider>
  );
};

/** A pill button that opens the order dialog, on the given package if there is one. */
export const OrderButton = ({
  packageName,
  variant,
  size,
  className,
  children,
}: GcButtonStyle & { packageName?: string; className?: string; children: ReactNode }) => {
  const openOrder = useContext(OrderContext);
  return (
    <button type="button" onClick={() => openOrder(packageName)} className={gcButtonClass({ variant, size, className })}>
      {children}
    </button>
  );
};

/**
 * A button that opens the order dialog on the given package. Plain by
 * default: pass the classes of whatever it should look like, or `button` to
 * give it the site's button shape (worked out here, because the site's button
 * styles can only be read on the client).
 */
export const OrderTrigger = ({
  packageName,
  button,
  className,
  children,
}: {
  packageName?: string;
  button?: { variant?: "default" | "outline"; size?: "default" | "sm" | "lg" };
  className?: string;
  children: ReactNode;
}) => {
  const openOrder = useContext(OrderContext);
  return (
    <button
      type="button"
      onClick={() => openOrder(packageName)}
      className={cn(button && buttonVariants(button), className)}
    >
      {children}
    </button>
  );
};
