import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { getSupabaseAdmin } from "@/lib/supabase";
import { RESTAURANT } from "@/data/restaurant";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please check your inquiry details.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.website && data.website.length > 0) {
    return NextResponse.json({ success: true, persisted: false });
  }

  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { error } = await supabase.from("inquiries").insert({
      inquiry_type: data.inquiryType,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      event_date: data.eventDate || null,
      guest_count: data.guestCount ?? null,
      package_interest: data.packageInterest || null,
      message: data.message,
      status: "new",
    });

    if (error) {
      console.error("Supabase inquiry insert failed:", error);
      return NextResponse.json(
        {
          error: `Unable to save your message right now. Please write directly to ${RESTAURANT.contact.eventsEmail}.`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        persisted: true,
        message: "Thank you for reaching out. Our hospitality desk will respond within 24 hours.",
      },
      { status: 201 }
    );
  }

  return NextResponse.json(
    {
      success: true,
      persisted: false,
      message:
        "Preview inquiry received. Add Supabase environment variables in .env.local to store inquiries persistently.",
    },
    { status: 201 }
  );
}
