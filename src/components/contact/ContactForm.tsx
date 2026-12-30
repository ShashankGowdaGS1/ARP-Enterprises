"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { ARP_CONTACT } from "@/data/contact";
import { LEGAL_PAGES_APPROVED } from "@/data/legal";
import { SERVICE_GROUPS } from "@/data/services";
import { cn } from "@/lib/cn";
import {
  buildContextWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/communication";
import {
  ENQUIRY_TYPE_OPTIONS,
  submitEnquiry,
  validateGeneralEnquiryForm,
  type ContactQueryContext,
  type GeneralEnquiryFieldErrors,
  type GeneralEnquiryFormValues,
} from "@/lib/enquiries";
import type { EnquiryType } from "@/types/enquiry";
import styles from "./Contact.module.css";

interface ContactFormProps {
  initialContext: ContactQueryContext;
  submissionEnabled: boolean;
}

export function ContactForm({
  initialContext,
  submissionEnabled,
}: ContactFormProps) {
  const initialValues: GeneralEnquiryFormValues = {
    name: "",
    phone: "",
    email: "",
    enquiryType: initialContext.enquiryType,
    propertyId: initialContext.propertyId,
    propertyTitle: initialContext.propertyTitle,
    serviceContext: initialContext.serviceId,
    location: "",
    message: "",
    website: "",
  };

  const [values, setValues] = useState<GeneralEnquiryFormValues>(initialValues);
  const [errors, setErrors] = useState<GeneralEnquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const submittingRef = useRef(false);
  const statusId = useId();
  const availabilityId = useId();

  function updateField<K extends keyof GeneralEnquiryFormValues>(
    field: K,
    nextValue: GeneralEnquiryFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!submissionEnabled || submittingRef.current) return;

    const { errors: validationErrors, payload } =
      validateGeneralEnquiryForm(values);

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
          setErrors(data.fieldErrors as GeneralEnquiryFieldErrors);
        }
        setSubmitError(data.message);
        return;
      }

      setSubmittedMessage(data.message);
      setValues({
        ...initialValues,
        enquiryType: "general",
        propertyId: "",
        propertyTitle: "",
        serviceContext: "",
      });
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  if (submittedMessage) {
    return (
      <div className={styles.formWrap}>
        <div className={styles.statusSuccess} role="status" aria-live="polite">
          <h2 className={styles.successTitle}>Enquiry received</h2>
          <p className={styles.successCopy}>{submittedMessage}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setSubmittedMessage(null)}
              className={styles.submitButton}
            >
              Send another enquiry
            </button>
            <Link href="/properties" className={styles.inlineLink}>
              Explore Properties
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const showPropertyField =
    values.enquiryType === "property" ||
    values.enquiryType === "site-visit-request";
  const showServiceField =
    values.enquiryType === "service" || values.enquiryType === "management";
  const showLocationField =
    values.enquiryType === "sell-property" ||
    values.enquiryType === "construction" ||
    values.enquiryType === "management";

  return (
    <div className={styles.formWrap}>
      <div className={styles.formHeader}>
        <h2 id="send-enquiry-heading" className={styles.formHeading}>
          Send an enquiry
        </h2>
        {!submissionEnabled && (
          <p id={availabilityId} className={styles.availabilityNotice} role="status">
            <span className={styles.availabilityDot} aria-hidden="true" />
            <span>
              Online form submission is temporarily unavailable while email
              delivery is being configured. Please reach us directly via Call or
              WhatsApp below.
            </span>
          </p>
        )}
      </div>

      {(initialContext.propertyId || initialContext.serviceLabel) && (
        <div className={styles.contextBanner} role="note">
          {initialContext.propertyId ? (
            <>
              Enquiry prefilled for property ID{" "}
              <strong>{initialContext.propertyId}</strong>
              {initialContext.propertyTitle
                ? ` — ${initialContext.propertyTitle}`
                : ""}
              .
            </>
          ) : (
            <>
              Enquiry prefilled for{" "}
              <strong>{initialContext.serviceLabel}</strong>.
            </>
          )}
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
        aria-labelledby="send-enquiry-heading"
        aria-describedby={submitError ? statusId : undefined}
      >
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website ?? ""}
            onChange={(event) => updateField("website", event.target.value)}
          />
        </div>

        <div className={cn(styles.fieldRow, styles.fieldRowTwo)}>
          <div className={styles.fieldGroup}>
            <label htmlFor="contact-name" className={styles.label}>
              Full name
              <span className={styles.requiredMark} aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your full name"
              className={cn(styles.input, errors.name && styles.inputError)}
            />
            {errors.name && (
              <p id="contact-name-error" className={styles.fieldError}>
                {errors.name}
              </p>
            )}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="contact-phone" className={styles.label}>
              Phone number
              <span className={styles.requiredMark} aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "contact-phone-error" : undefined
              }
              placeholder="e.g. +91 98XXXXXXXX"
              className={cn(styles.input, errors.phone && styles.inputError)}
            />
            {errors.phone && (
              <p id="contact-phone-error" className={styles.fieldError}>
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className={cn(styles.fieldRow, styles.fieldRowTwo)}>
          <div className={styles.fieldGroup}>
            <label htmlFor="contact-email" className={styles.label}>
              Email address
              <span className={styles.optionalHint}>(optional)</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              placeholder="name@example.com"
              className={cn(styles.input, errors.email && styles.inputError)}
            />
            {errors.email && (
              <p id="contact-email-error" className={styles.fieldError}>
                {errors.email}
              </p>
            )}
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="contact-type" className={styles.label}>
              Enquiry type
              <span className={styles.requiredMark} aria-hidden="true">
                *
              </span>
            </label>
            <div className={styles.selectWrap}>
              <select
                id="contact-type"
                name="enquiryType"
                value={values.enquiryType}
                onChange={(event) =>
                  updateField(
                    "enquiryType",
                    event.target.value as Exclude<EnquiryType, "staffing">,
                  )
                }
                className={styles.select}
              >
                {ENQUIRY_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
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
          </div>
        </div>

        {showPropertyField && (
          <div className={styles.fieldGroup}>
            <label htmlFor="contact-property-id" className={styles.label}>
              Property ID
              <span className={styles.optionalHint}>(optional)</span>
            </label>
            <input
              id="contact-property-id"
              name="propertyId"
              type="text"
              value={values.propertyId}
              onChange={(event) =>
                updateField("propertyId", event.target.value)
              }
              placeholder="Reference ID if enquiring about a specific listing"
              className={styles.input}
            />
          </div>
        )}

        {showServiceField && (
          <div className={styles.fieldGroup}>
            <label htmlFor="contact-service" className={styles.label}>
              Service area
              <span className={styles.optionalHint}>(optional)</span>
            </label>
            <div className={styles.selectWrap}>
              <select
                id="contact-service"
                name="serviceContext"
                value={values.serviceContext}
                onChange={(event) =>
                  updateField("serviceContext", event.target.value)
                }
                className={styles.select}
              >
                <option value="">Select a service area</option>
                {SERVICE_GROUPS.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.title}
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
          </div>
        )}

        {showLocationField && (
          <div className={styles.fieldGroup}>
            <label htmlFor="contact-location" className={styles.label}>
              Property or project location
              <span className={styles.optionalHint}>(optional)</span>
            </label>
            <input
              id="contact-location"
              name="location"
              type="text"
              value={values.location}
              onChange={(event) => updateField("location", event.target.value)}
              placeholder="Town, village or area in Karnataka"
              className={styles.input}
            />
          </div>
        )}

        {values.enquiryType === "site-visit-request" && (
          <p className={styles.visitNote}>
            Site visit requests are subject to confirmation and are not
            confirmed appointments.
          </p>
        )}

        {values.enquiryType === "sell-property" && (
          <p className={styles.visitNote}>
            Ready with extent and property details? Use the dedicated{" "}
            <Link href="/sell-property" className={styles.inlineLink}>
              Sell Your Property form
            </Link>
            .
          </p>
        )}

        <div className={styles.fieldGroup}>
          <label htmlFor="contact-message" className={styles.label}>
            Message
            <span className={styles.requiredMark} aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={3}
            required
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            placeholder="Tell us how we can assist you"
            className={cn(styles.textarea, errors.message && styles.inputError)}
          />
          {errors.message && (
            <p id="contact-message-error" className={styles.fieldError}>
              {errors.message}
            </p>
          )}
        </div>

        <div className={styles.submitBlock}>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={!submissionEnabled || submitting}
              aria-describedby={!submissionEnabled ? availabilityId : undefined}
              className={styles.submitButton}
            >
              {submitting && (
                <span className={styles.spinner} aria-hidden="true" />
              )}
              <span>{submitting ? "Sending enquiry…" : "Send Enquiry"}</span>
            </button>
            {!submissionEnabled &&
              (() => {
                const waUrl = buildWhatsAppUrl(
                  ARP_CONTACT.whatsapp,
                  buildContextWhatsAppMessage(
                    values.enquiryType === "construction"
                      ? "construction"
                      : values.enquiryType === "sell-property"
                        ? "sell-property"
                        : values.enquiryType === "service" ||
                            values.enquiryType === "management"
                          ? "services"
                          : "general",
                    values.propertyId
                      ? `Property Reference ID: ${values.propertyId}`
                      : undefined,
                  ),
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
          <p className={styles.visitNote}>
            Do not include Aadhaar numbers, bank details, or private title
            documents. Fields marked * are required.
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
