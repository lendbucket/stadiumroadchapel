import type { Metadata } from "next";
import { SITE_NAME, CONTACT_EMAIL, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | Stadium Road Chapel",
  description: "Privacy policy for Stadium Road Chapel in Alice, Texas. How we collect, use, and protect your personal information when you visit our site or make a donation.",
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: {
    title: "Privacy Policy | Stadium Road Chapel",
    description: "Privacy policy for Stadium Road Chapel in Alice, Texas. How we collect, use, and protect your personal information when you visit our site or make a donation.",
    url: `${SITE_URL}/privacy`,
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | Stadium Road Chapel",
    description: "Privacy policy for Stadium Road Chapel in Alice, Texas. How we collect, use, and protect your personal information when you visit our site or make a donation.",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-sm">
            Last updated: June 10, 2025
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-narrow">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Information We Collect
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                When you use our contact, prayer request, or volunteer forms, we
                collect the information you provide: your name, email address,
                and message content. When you make a donation, payment
                processing is handled by Stripe. We do not store your credit
                card information on our servers.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                How We Use Your Information
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                We use your information to respond to your messages, process
                donations, send email updates you have signed up for, and
                communicate about the chapel project. We do not sell, rent, or
                share your personal information with third parties for marketing
                purposes.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Email Communications
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                If you sign up for email updates, we will send you periodic
                updates about the chapel build. You can unsubscribe at any time
                by replying to any email with the word &quot;unsubscribe&quot; or by
                contacting us directly.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Third-Party Services
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                We use Stripe for payment processing and Resend for email
                delivery. These services have their own privacy policies. We
                use no analytics or tracking cookies on this website.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Prayer Requests
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                All prayer requests are treated as confidential. They are
                received by chapel leadership only and are never published or
                shared publicly.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Contact
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                If you have questions about this privacy policy, contact us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
