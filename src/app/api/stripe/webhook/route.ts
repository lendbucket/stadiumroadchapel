import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { getResend, getFromEmail, NOTIFY_EMAIL } from "@/lib/resend";

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    const body = await req.text();
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch {
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    );
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "invoice.payment_succeeded"
  ) {
    const session = event.data.object;
    const resend = getResend();

    if (resend) {
      const amountTotal =
        "amount_total" in session && session.amount_total
          ? (session.amount_total / 100).toFixed(2)
          : "unknown";

      const customerEmail =
        "customer_email" in session ? session.customer_email : null;

      const mode = "mode" in session ? session.mode : "unknown";

      await resend.emails.send({
        from: getFromEmail(),
        to: NOTIFY_EMAIL,
        subject: `New Donation: $${amountTotal}`,
        text: [
          `A new donation has been received.`,
          "",
          `Amount: $${amountTotal}`,
          `Type: ${mode === "subscription" ? "Monthly" : "One-time"}`,
          `Donor email: ${customerEmail || "Not provided"}`,
          `Event: ${event.type}`,
          "",
          "View details in your Stripe dashboard.",
        ].join("\n"),
      });
    }
  }

  return NextResponse.json({ received: true });
}
