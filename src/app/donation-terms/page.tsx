import type { Metadata } from "next";
import {
  SITE_NAME,
  LEGAL_ENTITY,
  CONTACT_EMAIL,
  ADDRESS,
  TAX_LANGUAGE,
  SITE_URL,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Donation Terms | Stadium Road Chapel",
  description: "Donation terms for Stadium Road Chapel in Alice, Texas. Read about how gifts are used, recurring donation policies, refunds, and the Founding Builders program.",
  alternates: { canonical: `${SITE_URL}/donation-terms` },
  openGraph: {
    title: "Donation Terms | Stadium Road Chapel",
    description: "Donation terms for Stadium Road Chapel in Alice, Texas. Read about how gifts are used, recurring donation policies, refunds, and the Founding Builders program.",
    url: `${SITE_URL}/donation-terms`,
  },
  twitter: {
    card: "summary",
    title: "Donation Terms | Stadium Road Chapel",
    description: "Donation terms for Stadium Road Chapel in Alice, Texas. Read about how gifts are used, recurring donation policies, refunds, and the Founding Builders program.",
  },
};

export default function DonationTermsPage() {
  return (
    <>
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Donation Terms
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
                Donations
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                All donations to {LEGAL_ENTITY} are voluntary. Online
                donations are processed securely through Stripe. You may also
                donate by check mailed to {ADDRESS.full}.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Use of Funds
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                Donations to {LEGAL_ENTITY} are used to support the building
                and operation of the chapel. While we make every effort to use
                funds as described, {LEGAL_ENTITY} reserves the right to
                allocate donations to the area of greatest need within the
                organization.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Recurring Donations
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                Monthly donations will be charged on the same date each month
                until you cancel. You may cancel a recurring donation at any
                time by contacting us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Refunds
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                Donations are generally non-refundable. If you believe an error
                was made, please contact us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                and we will work with you to resolve it.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Tax Information
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                {TAX_LANGUAGE}
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Founding Builders Recognition
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                Donors who meet the Founding Builders tier thresholds during the
                building phase may be recognized in the completed chapel.
                Recognition is entirely voluntary. Donors may choose to remain
                anonymous at any time by contacting us.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Contact
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                For questions about donations, contact{" "}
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
