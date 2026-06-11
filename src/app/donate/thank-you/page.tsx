import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Thank You | Stadium Road Chapel",
  description:
    "Thank you for your gift to Stadium Road Chapel in Alice, Texas. Your generosity is helping build a chapel that will serve this community for generations to come.",
  alternates: { canonical: `${SITE_URL}/donate/thank-you` },
  robots: { index: false },
  openGraph: {
    title: "Thank You | Stadium Road Chapel",
    description: "Thank you for your gift to Stadium Road Chapel in Alice, Texas. Your generosity is helping build a chapel that will serve this community for generations to come.",
    url: `${SITE_URL}/donate/thank-you`,
  },
  twitter: {
    card: "summary",
    title: "Thank You | Stadium Road Chapel",
    description: "Thank you for your gift to Stadium Road Chapel in Alice, Texas. Your generosity is helping build a chapel that will serve this community for generations to come.",
  },
};

export default function ThankYouPage() {
  return (
    <section className="section-padding bg-limestone-50">
      <div className="container-narrow text-center">
        <div className="bg-white rounded-2xl p-8 sm:p-12 border border-limestone-200 shadow-sm">
          <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-gold-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-oak">
            Thank You for Giving to Alice
          </h1>
          <p className="mt-4 text-oak-500 font-body text-lg leading-relaxed max-w-lg mx-auto">
            Your gift to {SITE_NAME} is making a real difference. Every dollar
            goes toward building a chapel for this community.
          </p>
          <p className="mt-4 text-oak-400 font-body text-sm">
            A receipt has been sent to your email from Stripe.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/news" className="btn-secondary">
              Follow the Build
            </Link>
            <Link href="/" className="btn-outline">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
