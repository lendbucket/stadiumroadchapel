import { NextRequest, NextResponse } from "next/server";
import { getResend, getFromEmail, NOTIFY_EMAIL } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, message, subscribe } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const resend = getResend();
    if (!resend) {
      return NextResponse.json(
        { error: "Email service is not configured yet. Please try again later or email us directly at inquiry@stadiumroadchapel.com." },
        { status: 503 }
      );
    }

    await resend.emails.send({
      from: getFromEmail(),
      to: NOTIFY_EMAIL,
      subject: `Contact Form: ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Subscribe to updates: ${subscribe ? "Yes" : "No"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
