import { z } from "zod";

export const reservationSchema = z.object({
  guestName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s\-()]{7,22}$/, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  reservationDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid reservation date."),
  reservationTime: z
    .string()
    .trim()
    .min(2, "Please select a preferred dining time."),
  guests: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest is required.")
    .max(20, "For parties over 20, please contact our Private Dining team."),
  seatingPreference: z.string().trim().max(80).optional().default("Main Dining Room"),
  occasion: z.string().trim().max(80).optional().default(""),
  specialRequests: z.string().trim().max(800).optional().default(""),
  // Honeypot anti-spam field — must stay empty
  website: z.string().max(0).optional(),
});

export type ReservationPayload = z.infer<typeof reservationSchema>;

export const inquirySchema = z.object({
  inquiryType: z
    .enum(["general", "private_dining", "catering", "feedback"])
    .default("general"),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(25).optional().default(""),
  eventDate: z.string().trim().optional().default(""),
  guestCount: z.coerce.number().int().min(1).max(2000).optional().nullable(),
  packageInterest: z.string().trim().max(120).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details about your inquiry (at least 10 characters).")
    .max(2000, "Message is too long."),
  website: z.string().max(0).optional(),
});

export type InquiryPayload = z.infer<typeof inquirySchema>;

export const chatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(1500),
      })
    )
    .min(1)
    .max(24),
  previousInteractionId: z.string().trim().max(200).optional().nullable(),
  sessionId: z.string().trim().max(120).optional().nullable(),
});
