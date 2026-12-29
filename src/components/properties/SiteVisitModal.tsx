"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import {
  buildSiteVisitWhatsAppMessage,
  buildWhatsAppUrl,
  getTodayIsoDate,
  validateSiteVisitInput,
  type SiteVisitFieldErrors,
  type SiteVisitFormValues,
} from "@/lib/communication";
import styles from "./PropertyDetail.module.css";

interface SiteVisitModalProps {
  propertyId: string;
  propertyTitle: string;
  location?: string;
  canonicalUrl?: string;
  /** Approved WhatsApp number only; undefined when unapproved/unavailable. */
  approvedWhatsAppNumber?: string;
  /** Fallback enquiry route when WhatsApp is not configured. */
  fallbackEnquiryHref: string;
  /**
   * When true (private local review mode only), validates and displays the
   * prepared message without opening WhatsApp or transmitting anything.
   */
  simulationMode?: boolean;
}

const EMPTY_VALUES: SiteVisitFormValues = {
  name: "",
  phone: "",
  preferredDate: "",
  requirements: "",
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SiteVisitModal({
  propertyId,
  propertyTitle,
  location,
  canonicalUrl,
  approvedWhatsAppNumber,
  fallbackEnquiryHref,
  simulationMode = false,
}: SiteVisitModalProps) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<SiteVisitFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<SiteVisitFieldErrors>({});
  const [handoffMessage, setHandoffMessage] = useState<string | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const nameId = useId();
  const phoneId = useId();
  const dateId = useId();
  const notesId = useId();

  const todayIso = getTodayIsoDate();

  function resetAndClose() {
    setOpen(false);
    setValues(EMPTY_VALUES);
    setErrors({});
    setHandoffMessage(null);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        setValues(EMPTY_VALUES);
        setErrors({});
        setHandoffMessage(null);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter(
        (el) =>
          el.getClientRects().length > 0 &&
          window.getComputedStyle(el).visibility !== "hidden",
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateSiteVisitInput(values, todayIso);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});

    const message = buildSiteVisitWhatsAppMessage(
      { title: propertyTitle, id: propertyId, location, canonicalUrl },
      values,
    );

    if (simulationMode) {
      setValues(EMPTY_VALUES);
      setHandoffMessage(
        `REVIEW SIMULATION ONLY — No WhatsApp message was sent and no details were stored.\n\nPrepared message:\n${message}`,
      );
      return;
    }

    const waUrl = buildWhatsAppUrl(approvedWhatsAppNumber, message);

    if (!waUrl) {
      setHandoffMessage(
        "WhatsApp enquiry is not yet enabled for this website. Please use the online Contact form below to send your site visit request.",
      );
      return;
    }

    window.open(waUrl, "_blank", "noopener,noreferrer");
    setValues(EMPTY_VALUES);
    setHandoffMessage(
      "WhatsApp opened with your prepared visit request. Please review and send the message there. This is NOT a confirmed appointment until ARP Enterprises confirms.",
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setErrors({});
          setHandoffMessage(null);
          setOpen(true);
        }}
        className={styles.secondaryCta}
      >
        Request a Site Visit
      </button>

      {open && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) resetAndClose();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={styles.modalPanel}
          >
            <div className={styles.modalHeader}>
              <div>
                <h2 id={titleId} className={styles.modalTitle}>
                  Request a Site Visit
                </h2>
                <p className={styles.modalSummary}>
                  <strong>{propertyTitle}</strong> · Ref: {propertyId}
                  {location ? ` · ${location}` : ""}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={resetAndClose}
                aria-label="Close site visit dialog"
                className={styles.modalClose}
              >
                <svg
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  width={18}
                  height={18}
                >
                  <path
                    d="M4.5 4.5l9 9M13.5 4.5l-9 9"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {handoffMessage ? (
              <div className={styles.modalNotice} role="status" aria-live="polite">
                <p style={{ whiteSpace: "pre-line", margin: 0 }}>{handoffMessage}</p>
                <div className={styles.modalActions}>
                  {!approvedWhatsAppNumber && !simulationMode && (
                    <Link
                      href={fallbackEnquiryHref}
                      className={styles.primaryCta}
                      onClick={resetAndClose}
                    >
                      Open Contact Form
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className={styles.secondaryCta}
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className={styles.modalForm}>
                <div className={styles.modalField}>
                  <label htmlFor={nameId} className={styles.modalLabel}>
                    Full name <span className={styles.modalReq}>*</span>
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, name: event.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${nameId}-err` : undefined}
                    className={styles.modalInput}
                  />
                  {errors.name && (
                    <p
                      id={`${nameId}-err`}
                      role="alert"
                      className={styles.modalError}
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={styles.modalField}>
                  <label htmlFor={phoneId} className={styles.modalLabel}>
                    Phone number <span className={styles.modalReq}>*</span>
                  </label>
                  <input
                    id={phoneId}
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, phone: event.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? `${phoneId}-err` : undefined}
                    className={styles.modalInput}
                  />
                  {errors.phone && (
                    <p
                      id={`${phoneId}-err`}
                      role="alert"
                      className={styles.modalError}
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className={styles.modalField}>
                  <label htmlFor={dateId} className={styles.modalLabel}>
                    Preferred visit date{" "}
                    <span className={styles.modalOpt}>(optional)</span>
                  </label>
                  <input
                    id={dateId}
                    type="date"
                    min={todayIso}
                    value={values.preferredDate}
                    onChange={(event) => {
                      setValues((prev) => ({
                        ...prev,
                        preferredDate: event.target.value,
                      }));
                      if (errors.preferredDate) {
                        setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={errors.preferredDate ? `${dateId}-err` : undefined}
                    className={styles.modalInput}
                  />
                  {errors.preferredDate && (
                    <p
                      id={`${dateId}-err`}
                      role="alert"
                      className={styles.modalError}
                    >
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div className={styles.modalField}>
                  <label htmlFor={notesId} className={styles.modalLabel}>
                    Additional requirements{" "}
                    <span className={styles.modalOpt}>(optional)</span>
                  </label>
                  <textarea
                    id={notesId}
                    rows={3}
                    value={values.requirements}
                    onChange={(event) =>
                      setValues((prev) => ({
                        ...prev,
                        requirements: event.target.value,
                      }))
                    }
                    className={styles.modalTextarea}
                    placeholder="Questions or timing preferences"
                  />
                </div>

                <p className={styles.modalDisclaimer}>
                  Site visit requests are subject to confirmation by ARP
                  Enterprises and are not confirmed appointments. Details are not
                  stored in your browser.
                </p>

                <div className={styles.modalActions}>
                  {approvedWhatsAppNumber || simulationMode ? (
                    <button type="submit" className={styles.primaryCta}>
                      {simulationMode
                        ? "Preview Prepared Message"
                        : "Continue on WhatsApp"}
                    </button>
                  ) : (
                    <Link
                      href={fallbackEnquiryHref}
                      className={styles.primaryCta}
                      onClick={resetAndClose}
                    >
                      Enquire via Contact Form
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className={styles.secondaryCta}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
