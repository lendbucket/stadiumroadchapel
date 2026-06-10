import { NextRequest, NextResponse } from "next/server";
import { getResend, getFromEmail, NOTIFY_EMAIL } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, request, anonymous } = body;

    if (!request) {
      return NextResponse.json(
        { error: "A prayer request is required." },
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
      subject: `Prayer Request${anonymous ? " (Anonymous)" : name ? `: ${name}` : ""}`,
      text: [
        anonymous ? "Submitted anonymously" : `Name: ${name || "Not provided"}`,
        anonymous ? "" : `Email: ${email || "Not provided"}`,
        "",
        "Prayer Request:",
        request,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit prayer request. Please try again." },
      { status: 500 }
    );
  }
}
