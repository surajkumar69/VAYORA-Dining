import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { chatRequestSchema } from "@/lib/validation";
import { buildVayoraSystemInstruction } from "@/lib/vayora-knowledge";
import { getSupabaseAdmin } from "@/lib/supabase";
import { MENU_ITEMS, RESTAURANT } from "@/data/restaurant";

export const runtime = "nodejs";

/**
 * Concise, strictly grounded offline assistant fallback used ONLY when
 * GEMINI_API_KEY is not yet configured in the environment.
 * Explicitly informs the guest that live AI is not yet enabled so we never
 * masquerade as a scripted bot pretending to be AI.
 */
function buildUnconfiguredNotice(userQuery: string): string {
  const q = userQuery.toLowerCase();

  if (q.includes("hour") || q.includes("open") || q.includes("time") || q.includes("monday")) {
    const hrs = RESTAURANT.hours
      .map((h) => `• **${h.days}**: Lunch ${h.lunch} | Dinner ${h.dinner}`)
      .join("\n");
    return `Live AI reasoning is awaiting \`GEMINI_API_KEY\` configuration in \`.env.local\`, though I can share our verified opening hours from our configuration:\n\n${hrs}\n\nFor live seating availability, please use the **Reservations** form below or call ${RESTAURANT.contact.phoneDisplay}.`;
  }

  if (q.includes("address") || q.includes("where") || q.includes("location") || q.includes("contact") || q.includes("phone") || q.includes("email")) {
    return `Live AI reasoning is awaiting \`GEMINI_API_KEY\` configuration. Here are our verified concierge details:\n\n• **Address:** ${RESTAURANT.contact.addressLine1}, ${RESTAURANT.contact.city}, ${RESTAURANT.contact.country}\n• **Phone:** ${RESTAURANT.contact.phoneDisplay}\n• **Email:** ${RESTAURANT.contact.email}`;
  }

  if (q.includes("menu") || q.includes("price") || q.includes("dish") || q.includes("recommend") || q.includes("vegan") || q.includes("jain") || q.includes("allergen") || q.includes("gluten")) {
    const featured = MENU_ITEMS.filter((m) => m.featured)
      .slice(0, 5)
      .map(
        (m) =>
          `• **${m.name}** — ${RESTAURANT.currency.symbol}${m.priceINR.toLocaleString(
            RESTAURANT.currency.locale
          )} (${m.dietaryTags.join(", ")}${
            m.allergens.length ? `; Allergens: ${m.allergens.join(", ")}` : ""
          })`
      )
      .join("\n");
    return `Live AI reasoning is awaiting \`GEMINI_API_KEY\` configuration. From our verified menu data, guests often begin with:\n\n${featured}\n\nPlease confirm severe allergies directly with your steward upon arrival. Once \`GEMINI_API_KEY\` is added, I can provide personalized multi-turn pairings and allergen checks via Gemini.`;
  }

  return `Welcome to **${RESTAURANT.brandName}**. Live AI conversation via Google Gemini is ready to activate — please add \`GEMINI_API_KEY\` to \`.env.local\` (and restart the server).\n\nIn the meantime, you can ask me about **hours**, **location**, **signature menu & allergens**, or submit a booking directly in the **Table Reservations** section (#reservations).`;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please send a valid message.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { messages, previousInteractionId, sessionId } = parsed.data;
  const latestUserMessage = messages[messages.length - 1]?.content ?? "";
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-4-hydrogen";

  if (!apiKey) {
    return NextResponse.json({
      reply: buildUnconfiguredNotice(latestUserMessage),
      mode: "knowledge_preview",
      configured: false,
      model: null,
      interactionId: null,
    });
  }

  try {
    const client = new GoogleGenAI({ apiKey });
    const systemInstruction = buildVayoraSystemInstruction();

    // Multi-turn context: prefer previous_interaction_id when available,
    // otherwise supply recent transcript cleanly.
    const input = previousInteractionId
      ? latestUserMessage
      : messages
          .slice(-10)
          .map((m) => `${m.role === "user" ? "Guest" : "VAYORA AI"}: ${m.content}`)
          .join("\n\n");

    const interaction = await client.interactions.create({
      model,
      system_instruction: systemInstruction,
      input,
      ...(previousInteractionId ? { previous_interaction_id: previousInteractionId } : {}),
    });

    const reply =
      interaction.output_text?.trim() ||
      `I apologize — I couldn't compose a reply just now. Please reach our concierge desk directly at ${RESTAURANT.contact.phoneDisplay} or ${RESTAURANT.contact.email}.`;

    // Best-effort audit log to Supabase if configured
    const supabase = getSupabaseAdmin();
    if (supabase) {
      supabase
        .from("ai_chat_logs")
        .insert({
          session_id: sessionId || null,
          user_message: latestUserMessage,
          assistant_reply: reply,
          model_used: model,
        })
        .then(({ error }) => {
          if (error) console.warn("Supabase chat log insert skipped:", error.message);
        });
    }

    return NextResponse.json({
      reply,
      mode: "live_gemini",
      configured: true,
      model,
      interactionId: interaction.id ?? null,
    });
  } catch (err) {
    console.error("VAYORA AI Gemini error:", err);
    return NextResponse.json(
      {
        error:
          "VAYORA AI is momentarily unreachable. Please try again shortly or reach our concierge desk directly.",
        fallbackPhone: RESTAURANT.contact.phoneDisplay,
      },
      { status: 502 }
    );
  }
}
