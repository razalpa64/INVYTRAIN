import { NextResponse } from "next/server";
import { z } from "zod";

const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  division: z.enum(["projects", "learning", "events", "general"]),
  contextDetail: z
    .string()
    .trim()
    .max(120, "Detail is too long.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief note (at least 10 characters).")
    .max(2000, "Message must be under 2000 characters."),
  website: z.string().optional(), // Honeypot field
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message ?? "Please check your form details.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Silent drop if honeypot is triggered by automated bots
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: "filtered" });
    }

    const payload = {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      division: parsed.data.division,
      context_detail: parsed.data.contextDetail || null,
      message: parsed.data.message,
      submitted_at: new Date().toISOString(),
    };

    let deliveryMode: "supabase" | "webhook" | "direct-handoff" =
      "direct-handoff";

    // Optional Supabase persistence if project env vars are configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseServiceKey) {
      const res = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        deliveryMode = "supabase";
      }
    } else if (process.env.INQUIRY_WEBHOOK_URL) {
      const webhookRes = await fetch(process.env.INQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (webhookRes.ok) {
        deliveryMode = "webhook";
      }
    }

    return NextResponse.json(
      {
        ok: true,
        deliveryMode,
        summary: {
          division: payload.division,
          submittedAt: payload.submitted_at,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your enquiry right now. Please try again.",
      },
      { status: 400 }
    );
  }
}
