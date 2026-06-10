import { NextRequest, NextResponse } from "next/server";
import { getResend, getFromEmail, NOTIFY_EMAIL } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    const resend = getResend();
    if (!resend) {
      return NextResponse.json(
        { error: "Email service is not configured yet. Please try again later." },
        { status: 503 }
      );
    }

    await resend.emails.send({
      from: getFromEmail(),
      to: NOTIFY_EMAIL,
      subject: "New Email Subscriber",
      text: `New subscriber: ${email}\n\nAdd this address to your email update list.`,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again." },
      { status: 500 }
    );
  }
}
