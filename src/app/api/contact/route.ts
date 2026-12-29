import { z } from "zod";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { PROFILE } from "@/data/profile";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  subject: z.string().trim().min(3, "Please add a brief subject.").max(140),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least a short message (10+ characters).")
    .max(3000),
  // Honeypot field — real users leave it empty; accept silently if filled by bots
  website: z.string().max(500).optional().or(z.literal("")),
});

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`contact:${ip}`, 5, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent recently. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Please check your input.";
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  // Silently accept honeypot triggers
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clean = (v: string | undefined) =>
    (v || "").trim().replace(/^['"]|['"]$/g, "");

  const apiKey = clean(process.env.RESEND_API_KEY);
  if (!apiKey) {
    return NextResponse.json(
      {
        error: `Email delivery is not configured on this server yet. Please email ${PROFILE.email} directly.`,
        code: "NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const toEmail = clean(process.env.CONTACT_TO_EMAIL) || PROFILE.email;
  const fromEmail =
    clean(process.env.CONTACT_FROM_EMAIL) || "Portfolio <onboarding@resend.dev>";

  try {
    const resend = new Resend(apiKey);
    const { name, email, subject, message } = parsed.data;

    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #18181b;">
          <h2 style="margin-bottom: 8px;">New portfolio inquiry</h2>
          <p style="margin: 0 0 4px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0 0 4px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <div style="padding: 16px; background: #f4f4f5; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        error: `Could not send message right now. Please reach out directly at ${PROFILE.email}.`,
      },
      { status: 502 }
    );
  }
}
