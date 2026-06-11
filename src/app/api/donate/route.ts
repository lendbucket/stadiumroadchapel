import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { SITE_URL } from "@/lib/constants";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount, frequency } = body;

    if (!amount || amount < 500) {
      return NextResponse.json(
        { error: "The minimum donation is $5.00." },
        { status: 400 }
      );
    }

    const stripe = getStripe();
    if (!stripe) {
      return NextResponse.json(
        { error: "Online donations are not available yet. Please check back soon or mail a check to 150 Stadium Dr, Alice, TX 78332." },
        { status: 503 }
      );
    }

    if (frequency === "monthly") {
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [
          {
            price_data: {
              currency: "usd",
              recurring: { interval: "month" },
              product_data: {
                name: "Stadium Road Chapel Monthly Gift",
                description: "Monthly donation to Stadium Road Chapel in Alice, Texas",
              },
              unit_amount: amount,
            },
            quantity: 1,
          },
        ],
        success_url: `${SITE_URL}/donate/thank-you?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${SITE_URL}/donate`,
      });

      return NextResponse.json({ url: session.url });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Stadium Road Chapel One-Time Gift",
              description: "One-time donation to Stadium Road Chapel in Alice, Texas",
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${SITE_URL}/donate/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}/donate`,
    });

    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
