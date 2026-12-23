import { NextResponse } from "next/server";
import {
  ENQUIRY_TYPE_OPTIONS,
  validateGeneralEnquiryForm,
  validateSellPropertyForm,
} from "@/lib/enquiries";
import type {
  EnquiryApiResponse,
  EnquiryType,
} from "@/types/enquiry";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 6;
const requestLog = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(clientKey) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(clientKey, timestamps);
  return false;
}

export async function POST(
  request: Request,
): Promise<NextResponse<EnquiryApiResponse>> {
  const forwarded = request.headers.get("x-forwarded-for") ?? "local";
  const clientKey = forwarded.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "Too many enquiry attempts in a short time. Please wait a minute and try again.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Invalid enquiry request payload.",
      },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Invalid enquiry request payload.",
      },
      { status: 400 },
    );
  }

  const raw = body as Record<string, unknown>;

  // Honeypot spam protection — reject quietly without forwarding
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Unable to accept this submission.",
      },
      { status: 400 },
    );
  }

  const enquiryType =
    typeof raw.enquiryType === "string" ? raw.enquiryType : "general";

  let validatedPayload: Record<string, unknown> | null = null;

  if (enquiryType === "sell-property" && "extentAmount" in raw) {
    const { errors, payload } = validateSellPropertyForm({
      name: typeof raw.name === "string" ? raw.name : "",
      phone: typeof raw.phone === "string" ? raw.phone : "",
      email: typeof raw.email === "string" ? raw.email : "",
      propertyType: typeof raw.propertyType === "string" ? raw.propertyType : "",
      location: typeof raw.location === "string" ? raw.location : "",
      extentAmount:
        raw.extentAmount !== undefined && raw.extentAmount !== null
          ? String(raw.extentAmount)
          : "",
      extentUnit: typeof raw.extentUnit === "string" ? raw.extentUnit : "",
      expectedPriceInr:
        raw.expectedPriceInr !== undefined && raw.expectedPriceInr !== null
          ? String(raw.expectedPriceInr)
          : "",
      message: typeof raw.message === "string" ? raw.message : "",
    });

    if (!payload) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Please review the highlighted fields and try again.",
          fieldErrors: errors,
        },
        { status: 400 },
      );
    }
    validatedPayload = { ...payload };
  } else {
    const allowedType = ENQUIRY_TYPE_OPTIONS.some(
      (opt) => opt.value === enquiryType,
    )
      ? (enquiryType as Exclude<EnquiryType, "staffing">)
      : "general";

    const { errors, payload } = validateGeneralEnquiryForm({
      name: typeof raw.name === "string" ? raw.name : "",
      phone: typeof raw.phone === "string" ? raw.phone : "",
      email: typeof raw.email === "string" ? raw.email : "",
      enquiryType: allowedType,
      propertyId: typeof raw.propertyId === "string" ? raw.propertyId : "",
      propertyTitle:
        typeof raw.propertyTitle === "string" ? raw.propertyTitle : "",
      serviceContext:
        typeof raw.serviceContext === "string" ? raw.serviceContext : "",
      location: typeof raw.location === "string" ? raw.location : "",
      message: typeof raw.message === "string" ? raw.message : "",
    });

    if (!payload) {
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: "Please review the highlighted fields and try again.",
          fieldErrors: errors,
        },
        { status: 400 },
      );
    }
    validatedPayload = { ...payload };
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        message:
          "Online enquiry submission is currently unavailable. Your details were not submitted or saved.",
      },
      { status: 503 },
    );
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const secret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();
  if (secret) {
    headers.Authorization = `Bearer ${secret}`;
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        ...validatedPayload,
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          message:
            "We could not deliver your enquiry at this time. Your entered details have been kept so you can try again.",
        },
        { status: 502 },
      );
    }

    const successMessage =
      validatedPayload.enquiryType === "site-visit-request"
        ? "Your site visit request has been received. This request is not a confirmed appointment; our team will follow up to confirm availability."
        : validatedPayload.enquiryType === "sell-property"
          ? "Your property enquiry has been received. It has not been published as a listing."
          : "Your enquiry has been received. Our team will review your message and follow up.";

    return NextResponse.json(
      {
        ok: true,
        message: successMessage,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "A connection issue prevented delivery. Your entered details have been kept so you can try again.",
      },
      { status: 502 },
    );
  }
}
