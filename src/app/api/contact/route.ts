import { Resend } from "resend";
import { NextResponse } from "next/server";

const SUBJECT_LABELS: Record<string, string> = {
  "algemene-vraag": "Algemene vraag",
  boeking: "Boeking aanvragen",
  oefenavonden: "Opgave oefenavonden",
  anders: "Anders",
};

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    console.error("Contact form is not configured: missing RESEND_API_KEY or CONTACT_TO_EMAIL");
    return NextResponse.json(
      { error: "Contact form is not configured" },
      { status: 500 }
    );
  }

  const { name, email, subject, message } = await request.json();

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof subject !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !subject.trim() ||
    !message.trim()
  ) {
    return NextResponse.json(
      { error: "Alle velden zijn verplicht" },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Ongeldig e-mailadres" },
      { status: 400 }
    );
  }

  const resend = new Resend(apiKey);
  const subjectLabel = SUBJECT_LABELS[subject] || subject;

  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
    to: toEmail,
    replyTo: email,
    subject: `[Contactformulier] ${subjectLabel} — ${name}`,
    text: `Naam: ${name}\nE-mail: ${email}\nOnderwerp: ${subjectLabel}\n\n${message}`,
  });

  if (error) {
    console.error("Resend error:", error);
    return NextResponse.json(
      { error: "Verzenden is mislukt" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
