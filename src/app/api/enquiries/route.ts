import { NextResponse } from "next/server";
import { deliverEnquiry } from "@/lib/enquiry-delivery";
import {
  ENQUIRY_TYPE_OPTIONS,
  validateGeneralEnquiryForm,
  validateSellPropertyForm,
} from "@/lib/enquiries";
import {
  checkRateLimit,
  hashClientKey,
  isAllowedOrigin,
  sanitizeHeaderValue,
} from "@/lib/enquiry-security";
import type {
  EnquiryApiResponse,
  EnquiryPayload,
  EnquiryType,
  SellPropertyEnquiryPayload,
} from "@/types/enquiry";

const MAX_BODY_BYTES = 16_384;

export async function POST(
  request: Request,
): Promise<NextResponse<EnquiryApiResponse>> {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Enquiry origin is not permitted.",
      },
      { status: 403 },
    );
  }

  const forwarded = request.headers.get("x-forwarded-for") ?? "local";
  const rawIp = forwarded.split(",")[0]?.trim() || "local";
  const hashedKey = hashClientKey(rawIp);
  const rateCheck = checkRateLimit(hashedKey);

  if (rateCheck.limited) {
    return NextResponse.json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        message:
          "Too many enquiry attempts in a short time. Please wait a minute and try again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateCheck.retryAfterSeconds),
        },
      },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Enquiry request is too large.",
      },
      { status: 413 },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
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

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Enquiry request is too large.",
      },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(rawText);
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

  // Honeypot spam protection — reject quietly without forwarding or storing PII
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

  let validatedPayload: EnquiryPayload | SellPropertyEnquiryPayload;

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
    validatedPayload = payload;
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
    validatedPayload = payload;
  }

  const rawIdempotency = request.headers.get("idempotency-key");
  const idempotencyKey = rawIdempotency
    ? sanitizeHeaderValue(rawIdempotency, 128)
    : undefined;

  const delivery = await deliverEnquiry(validatedPayload, { idempotencyKey });

  if (!delivery.ok) {
    if (delivery.code === "NOT_CONFIGURED") {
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
}
