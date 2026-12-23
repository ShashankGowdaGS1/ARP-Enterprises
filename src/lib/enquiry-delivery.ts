import { getPropertyTypeLabel } from "@/data/properties";
import { getEnquiryDeliveryConfig } from "@/lib/enquiry-config";
import { ENQUIRY_TYPE_OPTIONS } from "@/lib/enquiries";
import { escapeHtml, sanitizeHeaderValue } from "@/lib/enquiry-security";
import { AREA_UNIT_LABELS, formatINR } from "@/lib/properties";
import type {
  EnquiryPayload,
  SellPropertyEnquiryPayload,
} from "@/types/enquiry";

export type DeliveredEnquiryInput = EnquiryPayload | SellPropertyEnquiryPayload;

export type EnquiryDeliveryResult =
  | { ok: true; provider: "resend" | "webhook"; messageId?: string }
  | { ok: false; code: "NOT_CONFIGURED" | "DELIVERY_FAILED" };

function isSellPropertyPayload(
  payload: DeliveredEnquiryInput,
): payload is SellPropertyEnquiryPayload {
  return (
    payload.enquiryType === "sell-property" &&
    "extentAmount" in payload &&
    "extentUnit" in payload
  );
}

function getCategoryLabel(type: DeliveredEnquiryInput["enquiryType"]): string {
  return (
    ENQUIRY_TYPE_OPTIONS.find((option) => option.value === type)?.label ??
    type
  );
}

function formatSubmissionTimestamps(now: Date): { ist: string; utc: string } {
  const ist = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(now);
  return { ist: `${ist} IST`, utc: now.toISOString() };
}

function buildEnquiryRows(
  payload: DeliveredEnquiryInput,
  timestamps: { ist: string; utc: string },
): Array<{ label: string; value: string }> {
  const rows: Array<{ label: string; value: string }> = [
    { label: "Enquiry category", value: getCategoryLabel(payload.enquiryType) },
    { label: "Customer name", value: payload.name },
    { label: "Phone number", value: payload.phone },
  ];

  if (payload.email) {
    rows.push({ label: "Email address", value: payload.email });
  }

  if (payload.propertyId) {
    rows.push({ label: "Property ID", value: payload.propertyId });
  }

  if (payload.propertyTitle) {
    rows.push({ label: "Property title", value: payload.propertyTitle });
  }

  if (isSellPropertyPayload(payload)) {
    rows.push({
      label: "Property type",
      value: getPropertyTypeLabel(payload.propertyType) ?? payload.propertyType,
    });
    rows.push({
      label: "Property extent",
      value: `${payload.extentAmount} ${AREA_UNIT_LABELS[payload.extentUnit]}`,
    });
    if (typeof payload.expectedPriceInr === "number") {
      rows.push({
        label: "Expected asking price",
        value: formatINR(payload.expectedPriceInr),
      });
    }
  }

  if (payload.location) {
    rows.push({ label: "Location", value: payload.location });
  }

  if (payload.pageContext) {
    rows.push({ label: "Submitted from", value: payload.pageContext });
  }

  rows.push({ label: "Submitted at", value: `${timestamps.ist} (${timestamps.utc})` });

  return rows;
}

export function buildEnquiryEmailContent(
  payload: DeliveredEnquiryInput,
  now: Date = new Date(),
): {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
} {
  const category = getCategoryLabel(payload.enquiryType);
  const timestamps = formatSubmissionTimestamps(now);
  const rows = buildEnquiryRows(payload, timestamps);

  const subjectSuffix = payload.propertyId
    ? ` — ${payload.propertyId}`
    : payload.location
      ? ` — ${payload.location}`
      : "";

  const subject = sanitizeHeaderValue(
    `[ARP Enquiry] ${category}${subjectSuffix}`,
    160,
  );

  const notice =
    payload.enquiryType === "site-visit-request"
      ? "Note: This is a site visit request and NOT a confirmed appointment."
      : isSellPropertyPayload(payload)
        ? "Note: Submitting this enquiry does NOT automatically publish a listing."
        : null;

  const textLines: string[] = [
    "New enquiry received from the ARP Enterprises website.",
    "",
    ...rows.map((row) => `${row.label}: ${row.value}`),
    "",
    "Message:",
    payload.message?.trim() || "(No additional message provided)",
  ];

  if (notice) {
    textLines.push("", notice);
  }

  const htmlRows = rows
    .map(
      (row) => `
      <tr>
        <th style="text-align:left;vertical-align:top;padding:8px 12px;border-bottom:1px solid #dedacd;color:#525e52;font-weight:600;font-size:13px;white-space:nowrap;">${escapeHtml(row.label)}</th>
        <td style="padding:8px 12px;border-bottom:1px solid #dedacd;color:#202720;font-size:14px;">${escapeHtml(row.value)}</td>
      </tr>`,
    )
    .join("");

  const safeMessage = escapeHtml(
    payload.message?.trim() || "(No additional message provided)",
  ).replaceAll("\n", "<br />");

  const htmlNotice = notice
    ? `<p style="margin:18px 0 0;padding:10px 14px;border-left:3px solid #c69c43;background:#f0ece0;color:#202720;font-size:13px;">${escapeHtml(notice)}</p>`
    : "";

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f8f5eb;font-family:Arial,sans-serif;color:#202720;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #dedacd;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background:#0a2012;color:#f8f5eb;padding:18px 24px;border-bottom:2px solid #c69c43;">
          <p style="margin:0;font-size:18px;font-weight:600;">ARP Enterprises — Website Enquiry</p>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            ${htmlRows}
          </table>
          <div style="margin-top:20px;">
            <p style="margin:0 0 8px;font-size:13px;font-weight:600;color:#525e52;">Message</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#202720;">${safeMessage}</p>
          </div>
          ${htmlNotice}
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const replyTo = payload.email
    ? sanitizeHeaderValue(payload.email, 160)
    : undefined;

  return {
    subject,
    text: textLines.join("\n"),
    html,
    replyTo,
  };
}

/**
 * Reusable server-side enquiry delivery service.
 * Dispatches only when a real provider is configured, never logs customer PII
 * or credentials, and confirms success strictly after provider acceptance.
 */
export async function deliverEnquiry(
  payload: DeliveredEnquiryInput,
  options?: { idempotencyKey?: string },
): Promise<EnquiryDeliveryResult> {
  const config = getEnquiryDeliveryConfig();
  if (!config) {
    return { ok: false, code: "NOT_CONFIGURED" };
  }

  const submittedAt = new Date();

  try {
    if (config.provider === "resend") {
      const email = buildEnquiryEmailContent(payload, submittedAt);
      const headers: Record<string, string> = {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      };
      if (options?.idempotencyKey) {
        headers["Idempotency-Key"] = sanitizeHeaderValue(
          options.idempotencyKey,
          128,
        );
      }

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers,
        body: JSON.stringify({
          from: config.fromEmail,
          to: [config.toEmail],
          subject: email.subject,
          text: email.text,
          html: email.html,
          ...(email.replyTo ? { reply_to: email.replyTo } : {}),
        }),
        signal: AbortSignal.timeout(10_000),
        cache: "no-store",
      });

      if (!response.ok) {
        return { ok: false, code: "DELIVERY_FAILED" };
      }

      let messageId: string | undefined;
      try {
        const result = (await response.json()) as { id?: string };
        if (typeof result.id === "string") messageId = result.id;
      } catch {
        // Provider returned 2xx without JSON body
      }

      return { ok: true, provider: "resend", messageId };
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (config.webhookSecret) {
      headers.Authorization = `Bearer ${config.webhookSecret}`;
    }
    if (options?.idempotencyKey) {
      headers["Idempotency-Key"] = sanitizeHeaderValue(
        options.idempotencyKey,
        128,
      );
    }

    const response = await fetch(config.webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        ...payload,
        submittedAt: submittedAt.toISOString(),
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });

    if (!response.ok) {
      return { ok: false, code: "DELIVERY_FAILED" };
    }

    return { ok: true, provider: "webhook" };
  } catch {
    return { ok: false, code: "DELIVERY_FAILED" };
  }
}
