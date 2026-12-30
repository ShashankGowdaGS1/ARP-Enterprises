"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { ARP_CONTACT } from "@/data/contact";
import { LEGAL_PAGES_APPROVED } from "@/data/legal";
import {
  APPROVED_LOCATIONS,
  PROPERTY_CATEGORIES,
  PROPERTY_TYPE_OPTIONS,
} from "@/data/properties";
import { cn } from "@/lib/cn";
import {
  buildContextWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/communication";
import {
  submitEnquiry,
  validateSellPropertyForm,
  type SellPropertyFieldErrors,
  type SellPropertyFormValues,
} from "@/lib/enquiries";
import { AREA_UNIT_LABELS } from "@/lib/properties";
import type { PropertyAreaUnit } from "@/types/property";
import styles from "./SellProperty.module.css";

interface SellPropertyFormProps {
  submissionEnabled: boolean;
}

const GROUPED_PROPERTY_TYPES = PROPERTY_CATEGORIES.map((category) => ({
  category: category.slug,
  label: category.label,
  options: PROPERTY_TYPE_OPTIONS.filter((opt) => opt.category === category.slug),
}));

const AREA_UNITS: readonly PropertyAreaUnit[] = [
  "acre",
  "gunta",
  "sq-ft",
  "sq-m",
];

const INITIAL_VALUES: SellPropertyFormValues = {
  name: "",
  phone: "",
  email: "",
  propertyType: "",
  location: "",
  extentAmount: "",
  extentUnit: "acre",
  expectedPriceInr: "",
  message: "",
  website: "",
};

export function SellPropertyForm({ submissionEnabled }: SellPropertyFormProps) {
  const [values, setValues] = useState<SellPropertyFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<SellPropertyFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const submittingRef = useRef(false);
  const datalistId = useId();
  const statusId = useId();

  function updateField<K extends keyof SellPropertyFormValues>(
    field: K,
    nextValue: SellPropertyFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!submissionEnabled || submittingRef.current) return;

    const { errors: validationErrors, payload } =
      validateSellPropertyForm(values);

    if (!payload) {
      setErrors(validationErrors);
      setSubmitError("Please review the highlighted fields before submitting.");
      return;
    }

    setErrors({});
    setSubmitError(null);
    submittingRef.current = true;
    setSubmitting(true);

    try {
      const data = await submitEnquiry({
        ...payload,
        ...(values.website ? { website: values.website } : {}),
      });

      if (!data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors as SellPropertyFieldErrors);
        }
        setSubmitError(data.message);
        return;
      }

      setSubmittedMessage(data.message);
      setValues(INITIAL_VALUES);
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  if (submittedMessage) {
    return (
      <div className={styles.formPanel}>
        <div className={styles.statusSuccess} role="status" aria-live="polite">
          <h2 className={styles.successTitle}>Enquiry received</h2>
          <p className={styles.successCopy}>{submittedMessage}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setSubmittedMessage(null)}
              className={styles.submitButton}
            >
              Submit another enquiry
            </button>
            <Link href="/properties" className={styles.inlineLink}>
              Browse Properties
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.formPanel}>
      {!submissionEnabled && (
        <div className={styles.statusNotice} role="note">
          <strong>Online form submission unavailable:</strong> Email delivery is
          not yet connected on this site, so the submit button is disabled and
          no form details are sent or saved. Please reach ARP directly using{" "}
          {ARP_CONTACT.phoneHref && ARP_CONTACT.phone ? (
            <a href={ARP_CONTACT.phoneHref} className={styles.inlineLink}>
              Call {ARP_CONTACT.phone}
            </a>
          ) : (
            "Call"
          )}{" "}
          or{" "}
          {ARP_CONTACT.whatsappHref ? (
            <a
              href={ARP_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.inlineLink}
            >
              WhatsApp
            </a>
          ) : (
            "WhatsApp"
          )}{" "}
          ({ARP_CONTACT.businessHours}).
        </div>
      )}

      {submitError && (
        <div
          id={statusId}
          className={styles.statusError}
          role="alert"
          aria-live="assertive"
        >
          {submitError}
        </div>
      )}

      <form
        noValidate
        onSubmit={handleSubmit}
        className={styles.form}
        aria-describedby={submitError ? statusId : undefined}
      >
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="sell-website">Website</label>
          <input
            id="sell-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website ?? ""}
            onChange={(event) => updateField("website", event.target.value)}
          />
        </div>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Contact information</legend>

          <div className={cn(styles.fieldRow, styles.fieldRowTwo)}>
            <div className={styles.fieldGroup}>
              <label htmlFor="sell-name" className={styles.label}>
                Full name
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="sell-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(event) => updateField("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "sell-name-error" : undefined}
                placeholder="Your full name"
                className={cn(styles.input, errors.name && styles.inputError)}
              />
              {errors.name && (
                <p id="sell-name-error" className={styles.fieldError}>
                  {errors.name}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="sell-phone" className={styles.label}>
                Phone number
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="sell-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={values.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "sell-phone-error" : undefined}
                placeholder="e.g. +91 98XXXXXXXX"
                className={cn(styles.input, errors.phone && styles.inputError)}
              />
              {errors.phone && (
                <p id="sell-phone-error" className={styles.fieldError}>
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="sell-email" className={styles.label}>
              Email address
              <span className={styles.optionalHint}>(optional)</span>
            </label>
            <input
              id="sell-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "sell-email-error" : undefined}
              placeholder="name@example.com"
              className={cn(styles.input, errors.email && styles.inputError)}
            />
            {errors.email && (
              <p id="sell-email-error" className={styles.fieldError}>
                {errors.email}
              </p>
            )}
          </div>
        </fieldset>

        <fieldset className={cn(styles.fieldset, styles.fieldsetDivider)}>
          <legend className={styles.legend}>Property information</legend>

          <div className={cn(styles.fieldRow, styles.fieldRowTwo)}>
            <div className={styles.fieldGroup}>
              <label htmlFor="sell-type" className={styles.label}>
                Property type
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </label>
              <div className={styles.selectWrap}>
                <select
                  id="sell-type"
                  name="propertyType"
                  required
                  value={values.propertyType}
                  onChange={(event) =>
                    updateField("propertyType", event.target.value)
                  }
                  aria-invalid={Boolean(errors.propertyType)}
                  aria-describedby={
                    errors.propertyType ? "sell-type-error" : undefined
                  }
                  className={cn(
                    styles.select,
                    errors.propertyType && styles.inputError,
                  )}
                >
                  <option value="">Select property type</option>
                  {GROUPED_PROPERTY_TYPES.map((group) => (
                    <optgroup key={group.category} label={group.label}>
                      {group.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={styles.selectChevron}
                >
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              {errors.propertyType && (
                <p id="sell-type-error" className={styles.fieldError}>
                  {errors.propertyType}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="sell-location" className={styles.label}>
                Property location
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="sell-location"
                name="location"
                type="text"
                list={datalistId}
                required
                value={values.location}
                onChange={(event) =>
                  updateField("location", event.target.value)
                }
                aria-invalid={Boolean(errors.location)}
                aria-describedby={
                  errors.location ? "sell-location-error" : undefined
                }
                placeholder="Town, village or area"
                className={cn(
                  styles.input,
                  errors.location && styles.inputError,
                )}
              />
              <datalist id={datalistId}>
                {APPROVED_LOCATIONS.map((loc) => (
                  <option key={loc.value} value={loc.label} />
                ))}
              </datalist>
              {errors.location && (
                <p id="sell-location-error" className={styles.fieldError}>
                  {errors.location}
                </p>
              )}
            </div>
          </div>

          <div className={cn(styles.fieldRow, styles.fieldRowExtent)}>
            <div className={styles.fieldGroup}>
              <label htmlFor="sell-extent" className={styles.label}>
                Property extent
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="sell-extent"
                name="extentAmount"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                required
                value={values.extentAmount}
                onChange={(event) =>
                  updateField("extentAmount", event.target.value)
                }
                aria-invalid={Boolean(errors.extentAmount)}
                aria-describedby={
                  errors.extentAmount ? "sell-extent-error" : undefined
                }
                placeholder="e.g. 5"
                className={cn(
                  styles.input,
                  errors.extentAmount && styles.inputError,
                )}
              />
              {errors.extentAmount && (
                <p id="sell-extent-error" className={styles.fieldError}>
                  {errors.extentAmount}
                </p>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="sell-unit" className={styles.label}>
                Measurement unit
                <span className={styles.requiredMark} aria-hidden="true">
                  *
                </span>
              </label>
              <div className={styles.selectWrap}>
                <select
                  id="sell-unit"
                  name="extentUnit"
                  required
                  value={values.extentUnit}
                  onChange={(event) =>
                    updateField("extentUnit", event.target.value)
                  }
                  aria-invalid={Boolean(errors.extentUnit)}
                  aria-describedby={
                    errors.extentUnit ? "sell-unit-error" : undefined
                  }
                  className={cn(
                    styles.select,
                    errors.extentUnit && styles.inputError,
                  )}
                >
                  {AREA_UNITS.map((unit) => (
                    <option key={unit} value={unit}>
                      {AREA_UNIT_LABELS[unit]}
                    </option>
                  ))}
                </select>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={styles.selectChevron}
                >
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              {errors.extentUnit && (
                <p id="sell-unit-error" className={styles.fieldError}>
                  {errors.extentUnit}
                </p>
              )}
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="sell-price" className={styles.label}>
              Expected asking price (INR)
              <span className={styles.optionalHint}>(optional)</span>
            </label>
            <input
              id="sell-price"
              name="expectedPriceInr"
              type="number"
              min="0"
              step="any"
              inputMode="numeric"
              value={values.expectedPriceInr}
              onChange={(event) =>
                updateField("expectedPriceInr", event.target.value)
              }
              aria-invalid={Boolean(errors.expectedPriceInr)}
              aria-describedby={
                errors.expectedPriceInr ? "sell-price-error" : undefined
              }
              placeholder="Total expected price in rupees"
              className={cn(
                styles.input,
                errors.expectedPriceInr && styles.inputError,
              )}
            />
            {errors.expectedPriceInr && (
              <p id="sell-price-error" className={styles.fieldError}>
                {errors.expectedPriceInr}
              </p>
            )}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="sell-message" className={styles.label}>
              Additional information
              <span className={styles.optionalHint}>(optional)</span>
            </label>
            <textarea
              id="sell-message"
              name="message"
              rows={4}
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="Access, plantation or building notes, or preferred time to speak"
              className={styles.textarea}
            />
          </div>
        </fieldset>

        <div className={styles.submitBlock}>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!submissionEnabled || submitting}
              className={styles.submitButton}
            >
              {submitting && (
                <span className={styles.submitSpinner} aria-hidden="true" />
              )}
              <span>
                {submitting ? "Submitting enquiry…" : "Submit Property Enquiry"}
              </span>
            </button>
            {!submissionEnabled &&
              (() => {
                const waUrl = buildWhatsAppUrl(
                  ARP_CONTACT.whatsapp,
                  buildContextWhatsAppMessage("sell-property"),
                );
                if (!waUrl) return null;
                return (
                  <>
                    {ARP_CONTACT.phoneHref && ARP_CONTACT.phone && (
                      <a
                        href={ARP_CONTACT.phoneHref}
                        className={styles.inlineLink}
                      >
                        Call {ARP_CONTACT.phone}
                      </a>
                    )}
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.inlineLink}
                    >
                      Continue on WhatsApp
                    </a>
                  </>
                );
              })()}
          </div>
          <p className={styles.submitFootnote}>
            Submitting an enquiry does not automatically publish a property
            listing. Fields marked * are required.
            {LEGAL_PAGES_APPROVED && (
              <>
                {" "}
                See our{" "}
                <Link href="/privacy-policy" className={styles.inlineLink}>
                  Privacy Policy
                </Link>
                .
              </>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
