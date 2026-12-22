import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { reservationSchema } from "@/lib/validation";
import { getSupabaseAdmin } from "@/lib/supabase";
import { RESTAURANT } from "@/data/restaurant";

export const runtime = "nodejs";

function generateConfirmationCode(): string {
  const random = randomBytes(3).toString("hex").toUpperCase();
  return `VAY-${random}`;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = reservationSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || "Please review your reservation details.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silent honeypot drop for bots
  if (data.website && data.website.length > 0) {
    return NextResponse.json({
      success: true,
      confirmationCode: "VAY-RECEIVED",
      persisted: false,
      message: "Reservation request received.",
    });
  }

  // Ensure date is today or in the future (IST-safe string check)
  const today = new Date();
  const isoToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(today.getDate()).padStart(2, "0")}`;

  if (data.reservationDate < isoToday) {
    return NextResponse.json(
      { error: "Please select today or a future date for your reservation." },
      { status: 400 }
    );
  }

  const confirmationCode = generateConfirmationCode();
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { error } = await supabase.from("reservations").insert({
      confirmation_code: confirmationCode,
      guest_name: data.guestName,
      phone: data.phone,
      email: data.email,
      reservation_date: data.reservationDate,
      reservation_time: data.reservationTime,
      guests: data.guests,
      seating_preference: data.seatingPreference || "Main Dining Room",
      occasion: data.occasion || null,
      special_requests: data.specialRequests || null,
      status: "pending",
    });

    if (error) {
      console.error("Supabase reservation insert failed:", error);
      return NextResponse.json(
        {
          error:
            "We could not record your reservation right now. Please call our concierge desk directly to confirm.",
          phone: RESTAURANT.contact.phoneDisplay,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        confirmationCode,
        persisted: true,
        storage: "supabase",
        summary: {
          guestName: data.guestName,
          date: data.reservationDate,
          time: data.reservationTime,
          guests: data.guests,
          seatingPreference: data.seatingPreference,
        },
        message:
          "Your reservation request has been recorded. Our concierge desk will confirm final seating shortly.",
      },
      { status: 201 }
    );
  }

  // Graceful preview mode when Supabase credentials are not yet configured
  return NextResponse.json(
    {
      success: true,
      confirmationCode,
      persisted: false,
      storage: "preview_mode",
      summary: {
        guestName: data.guestName,
        date: data.reservationDate,
        time: data.reservationTime,
        guests: data.guests,
        seatingPreference: data.seatingPreference,
      },
      message:
        "Preview confirmation generated. Connect Supabase environment variables to persist bookings to the database.",
    },
    { status: 201 }
  );
}
