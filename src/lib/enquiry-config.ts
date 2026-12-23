const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const NAMED_EMAIL_RE = /^[^<>]+<[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>$/;

export type EnquiryDeliveryConfig =
  | {
      provider: "resend";
      apiKey: string;
      fromEmail: string;
      toEmail: string;
    }
  | {
      provider: "webhook";
      webhookUrl: string;
      webhookSecret?: string;
    };

function isValidSender(value: string): boolean {
  return EMAIL_RE.test(value) || NAMED_EMAIL_RE.test(value);
}

function isValidHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (process.env.NODE_ENV === "production") {
      return url.protocol === "https:";
    }
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Resolves and validates server-only enquiry delivery configuration.
 * Returns null whenever required credentials or recipient addresses are missing
 * or malformed so submission remains safely unavailable.
 */
export function getEnquiryDeliveryConfig(): EnquiryDeliveryConfig | null {
  const explicitProvider = process.env.ENQUIRY_PROVIDER?.trim().toLowerCase();

  const resendKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim() ?? "";
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() ?? "";

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim() ?? "";
  const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim() || undefined;

  const resendValid =
    Boolean(resendKey) && isValidSender(fromEmail) && EMAIL_RE.test(toEmail);
  const webhookValid = Boolean(webhookUrl) && isValidHttpsUrl(webhookUrl);

  if (explicitProvider === "resend") {
    return resendValid
      ? { provider: "resend", apiKey: resendKey, fromEmail, toEmail }
      : null;
  }

  if (explicitProvider === "webhook") {
    return webhookValid
      ? { provider: "webhook", webhookUrl, webhookSecret }
      : null;
  }

  if (resendValid) {
    return { provider: "resend", apiKey: resendKey, fromEmail, toEmail };
  }

  if (webhookValid) {
    return { provider: "webhook", webhookUrl, webhookSecret };
  }

  return null;
}

export function isEnquiryDeliveryConfigured(): boolean {
  return getEnquiryDeliveryConfig() !== null;
}
