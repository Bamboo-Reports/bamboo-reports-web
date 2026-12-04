"use client";

import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  GCC_CONNECT_EMAIL,
  GCC_FORMS,
  THEME_TRACKS,
  type GccForm,
  type ThemeOption,
} from "@/components/gcc-connect/content";
import GccSelect, { GccMultiSelect, type OptionGroup } from "@/components/gcc-connect/GccSelect";
import { gcButtonClass } from "@/components/gcc-connect/ui";
import { submitToJotform } from "@/lib/jotformSubmit";
import { cn } from "@/lib/utils";

const POLICY_URL = "https://www.researchnxt.com/policy/";

// Jotform field names, read from the hosted BR - RSVP and BR - Host forms.
// The consent value is the checkbox option's exact text, as Jotform stores it.
const FIELD = {
  firstName: "q3_firstName",
  lastName: "q4_lastName",
  company: "q40_companyName",
  email: "q39_email39",
  phone: "q37_phoneNo",
  city: "q54_city",
  format: "q55_format",
  room: "q56_whoDo",
  consent: "q27_researchNxts[]",
} as const;
// The theme fields were added to each form separately, so their names differ.
const THEME_FIELD: Record<GccForm, { themes: string; customTheme: string }> = {
  rsvp: { themes: "q55_themes", customTheme: "q56_customTheme" },
  host: { themes: "q57_themes", customTheme: "q58_customTheme" },
};
const CONSENT_VALUE = `I Agree to Research NXT's <a target="_blank" href="${POLICY_URL}" rel="nofollow"> Policy T&C</a>`;

// Dropdown options exactly as they are in each Jotform form.
const CITIES = ["Bengaluru", "Chennai", "Delhi", "Gurugram", "Hyderabad", "Mumbai", "Pune"];
const CITY_FALLBACK: Record<GccForm, string> = { rsvp: "Another city", host: "Not sure yet" };
const FORMATS = ["Not sure yet", "1: Setup only", "2: Plus content and moderation", "3: End-to-end"];

/**
 * City options for a theme: its own cities, if any are named, then the
 * fallback. Themes without named cities ("Seven cities", "City to be
 * confirmed") offer every city.
 */
const cityOptions = (form: GccForm, themeCities?: string) => {
  const named = themeCities?.split(",").map((city) => city.trim()).filter((city) => CITIES.includes(city)) ?? [];
  return [...(named.length ? named : CITIES), CITY_FALLBACK[form]];
};

/** The last theme option; picking it asks for the theme in the person's own words. */
const CUSTOM_THEME = "Custom theme";

/** The 24 themes under their track headings, then the custom option. */
const themeGroups = (themeOptions: ThemeOption[]): OptionGroup[] => [
  ...THEME_TRACKS.map((track) => ({
    label: track,
    options: themeOptions.filter((theme) => theme.track === track).map((theme) => theme.title),
  })).filter((group) => group.options.length),
  { label: "Something else", options: [CUSTOM_THEME] },
];

type Values = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone: string;
  city: string;
  format: string;
  room: string;
  themes: string[];
  customTheme: string;
};
type TextKey = Exclude<keyof Values, "themes">;
type Errors = Partial<Record<keyof Values | "consent", string>>;

const emptyValues = (currentTheme?: string): Values => ({
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  phone: "",
  city: "",
  format: "",
  room: "",
  themes: currentTheme ? [currentTheme] : [],
  customTheme: "",
});

const validate = (form: GccForm, values: Values, consent: boolean, pickOne: boolean): Errors => {
  const errors: Errors = {};
  if (!values.firstName.trim()) errors.firstName = "Enter your first name.";
  if (!values.lastName.trim()) errors.lastName = "Enter your last name.";
  if (!values.email.trim()) errors.email = "Enter your work email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.company.trim()) errors.company = "Enter your company name.";
  if (!values.phone.trim()) errors.phone = "Enter your phone number.";
  else if (values.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a valid phone number.";
  // In the order the fields appear, so the first error gets the focus.
  if (!values.themes.length) errors.themes = pickOne ? "Choose a theme." : "Choose at least one theme.";
  if (values.themes.includes(CUSTOM_THEME) && !values.customTheme.trim())
    errors.customTheme = "Tell us the theme you have in mind.";
  if (!values.city) errors.city = "Choose a city.";
  if (form === "host" && !values.format) errors.format = "Choose a format.";
  if (!consent) errors.consent = "Please agree to the policy to continue.";
  return errors;
};

// Field styling from the design's .fld rules.
const controlClass = (invalid: boolean) =>
  cn(
    "min-h-12 w-full rounded-[10px] border bg-white px-4 py-3 text-base font-normal text-ink",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    invalid ? "border-destructive" : "border-[#C5CED8]",
  );

const Field = ({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) => (
  <div className={cn("flex min-w-0 flex-col gap-2", className)}>
    <label htmlFor={id} className="text-sm font-semibold text-ink">
      {label}
    </label>
    {children}
    {error ? (
      <p id={`${id}-error`} className="m-0 text-sm leading-[1.5] text-destructive">
        {error}
      </p>
    ) : null}
  </div>
);

const pair = "flex flex-wrap gap-4 [&>*]:flex-[1_1_140px]";

/**
 * The RSVP or host enquiry form in the GCC Connect design. Entries post to
 * the matching Jotform form (BR - RSVP or BR - Host), so submissions,
 * notifications and integrations work as they would from Jotform's page.
 */
type GccConnectFormProps = {
  form: GccForm;
  /** Every theme, for the theme dropdown. */
  themeOptions: ThemeOption[];
  /**
   * On a theme page: that theme's title and cities. The theme starts picked
   * and only one can be chosen; elsewhere people can pick several.
   */
  currentTheme?: string;
  themeCities?: string;
};

const GccConnectForm = ({ form, themeOptions, currentTheme, themeCities }: GccConnectFormProps) => {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [values, setValues] = useState<Values>(() => emptyValues(currentTheme));
  // Ticked by default, as on the pricing form; unticking blocks the submission.
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const isHost = form === "host";
  const pickOne = Boolean(currentTheme);
  // The page's cities apply while its own theme is picked; any other theme offers every city.
  const citiesFor = (themes: string[]) =>
    cityOptions(form, currentTheme && themes[0] === currentTheme ? themeCities : undefined);
  const cities = citiesFor(values.themes);
  const groups = themeGroups(themeOptions);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const update =
    (key: TextKey) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      set(key, event.target.value);
    };

  const control = (key: TextKey) => ({
    id: id(key),
    name: key,
    value: values[key],
    onChange: update(key),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${id(key)}-error` : undefined,
    className: controlClass(Boolean(errors[key])),
  });

  const pickThemes = (themes: string[]) => {
    set("themes", themes);
    // Clear a city the newly picked theme doesn't run in.
    if (values.city && !citiesFor(themes).includes(values.city)) set("city", "");
  };

  const select = (key: "city" | "format", placeholder: string, options: string[]) => (
    <GccSelect
      id={id(key)}
      value={values[key]}
      onValueChange={(value) => set(key, value)}
      placeholder={placeholder}
      groups={[{ options }]}
      invalid={Boolean(errors[key])}
      describedBy={errors[key] ? `${id(key)}-error` : undefined}
      className={controlClass(Boolean(errors[key]))}
    />
  );

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(form, values, consent, pickOne);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }

    setStatus("sending");
    try {
      await submitToJotform(GCC_FORMS[form].id, {
        [FIELD.firstName]: values.firstName.trim(),
        [FIELD.lastName]: values.lastName.trim(),
        [FIELD.company]: values.company.trim(),
        [FIELD.email]: values.email.trim(),
        [FIELD.phone]: values.phone.trim(),
        [FIELD.city]: values.city,
        ...(isHost ? { [FIELD.format]: values.format, [FIELD.room]: values.room.trim() } : {}),
        // One title per line in Jotform's long text field.
        [THEME_FIELD[form].themes]: values.themes.join("\n"),
        [THEME_FIELD[form].customTheme]: values.themes.includes(CUSTOM_THEME) ? values.customTheme.trim() : "",
        [FIELD.consent]: CONSENT_VALUE,
      });
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col gap-2 rounded-[10px] border border-[#C5CED8] bg-white px-6 py-8">
        <p className="m-0 text-xl font-bold leading-[1.3] tracking-[-0.01em] text-ink">
          Thanks, {values.firstName.trim()}.
        </p>
        <p className="m-0 text-base leading-[1.6] text-ink-soft">
          {isHost
            ? "We have your enquiry and will come back to you with themes, cities and a plan."
            : "We have your details and will invite you when a room is set in your city."}
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className={pair}>
        <Field id={id("firstName")} label="First name" error={errors.firstName}>
          <input {...control("firstName")} autoComplete="given-name" />
        </Field>
        <Field id={id("lastName")} label="Last name" error={errors.lastName}>
          <input {...control("lastName")} autoComplete="family-name" />
        </Field>
      </div>
      <Field id={id("email")} label="Work email" error={errors.email}>
        <input {...control("email")} type="email" inputMode="email" autoComplete="email" />
      </Field>
      <div className={pair}>
        <Field id={id("company")} label="Company" error={errors.company}>
          <input {...control("company")} autoComplete="organization" />
        </Field>
        <Field id={id("phone")} label="Phone" error={errors.phone}>
          <input {...control("phone")} type="tel" inputMode="tel" autoComplete="tel" />
        </Field>
      </div>
      <Field id={id("themes")} label={pickOne ? "Theme" : "Themes"} error={errors.themes}>
        {pickOne ? (
          <GccSelect
            id={id("themes")}
            value={values.themes[0] ?? ""}
            onValueChange={(theme) => pickThemes([theme])}
            placeholder="Choose a theme"
            groups={groups}
            invalid={Boolean(errors.themes)}
            describedBy={errors.themes ? `${id("themes")}-error` : undefined}
            className={controlClass(Boolean(errors.themes))}
          />
        ) : (
          <GccMultiSelect
            id={id("themes")}
            values={values.themes}
            onValuesChange={pickThemes}
            placeholder="Choose one or more themes"
            groups={groups}
            invalid={Boolean(errors.themes)}
            describedBy={errors.themes ? `${id("themes")}-error` : undefined}
            className={controlClass(Boolean(errors.themes))}
          />
        )}
      </Field>
      {values.themes.includes(CUSTOM_THEME) ? (
        <Field id={id("customTheme")} label="Which theme do you have in mind?" error={errors.customTheme}>
          <input {...control("customTheme")} placeholder="For example, GCC talent in tier-2 cities" />
        </Field>
      ) : null}
      {isHost ? (
        <>
          {/* One per row: side by side, the long format names don't fit. */}
          <Field id={id("city")} label="City" error={errors.city}>
            {select("city", "Choose a city", cities)}
          </Field>
          <Field id={id("format")} label="Format" error={errors.format}>
            {select("format", "Choose a format", FORMATS)}
          </Field>
          <Field id={id("room")} label="Who do you want in the room?" error={errors.room}>
            <textarea {...control("room")} rows={3} className={cn(controlClass(false), "min-h-24")} />
          </Field>
        </>
      ) : (
        <Field id={id("city")} label="City" error={errors.city}>
          {select("city", "Choose a city", cities)}
        </Field>
      )}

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
        <p role="alert" className="m-0 rounded-[10px] bg-destructive/10 px-4 py-3 text-sm leading-[1.5] text-destructive">
          We couldn&apos;t send your details. Please try again, or write to{" "}
          <a href={`mailto:${GCC_CONNECT_EMAIL}`} className="font-semibold text-destructive underline">
            {GCC_CONNECT_EMAIL}
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className={gcButtonClass({
          variant: isHost ? "orange" : "blue",
          size: "lg",
          className: "mt-1 justify-center disabled:cursor-wait disabled:opacity-70",
        })}
      >
        {status === "sending" ? "Sending…" : isHost ? "Send host enquiry" : "Send my RSVP"}
      </button>
    </form>
  );
};

export default GccConnectForm;
