import type { Metadata } from "next";
import { SITE_NAME, LEGAL_ENTITY, CONTACT_EMAIL, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use | Stadium Road Chapel",
  description: "Terms of use for the Stadium Road Chapel website in Alice, Texas. Read our terms before using the site, making donations, or submitting forms.",
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: {
    title: "Terms of Use | Stadium Road Chapel",
    description: "Terms of use for the Stadium Road Chapel website in Alice, Texas. Read our terms before using the site, making donations, or submitting forms.",
    url: `${SITE_URL}/terms`,
  },
  twitter: {
    card: "summary",
    title: "Terms of Use | Stadium Road Chapel",
    description: "Terms of use for the Stadium Road Chapel website in Alice, Texas. Read our terms before using the site, making donations, or submitting forms.",
  },
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Terms of Use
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
                Acceptance of Terms
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                By accessing and using the {SITE_NAME} website, you agree to
                these terms. If you do not agree, please do not use this
                website.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Use of the Website
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                This website is provided by {LEGAL_ENTITY} for informational
                purposes about the chapel project and to facilitate donations,
                volunteer signups, prayer requests, and communication. You agree
                to use this website only for lawful purposes.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Content
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                All content on this website is the property of {LEGAL_ENTITY}
                unless otherwise noted. You may not reproduce, distribute, or
                create derivative works from this content without written
                permission.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Disclaimer
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                This website is provided &quot;as is&quot; without warranties of any
                kind. {LEGAL_ENTITY} does not guarantee that the website will be
                uninterrupted or error-free.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Changes to Terms
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                We may update these terms from time to time. Changes will be
                posted on this page with an updated date.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-oak mb-3">
                Contact
              </h2>
              <p className="text-oak-500 font-body leading-relaxed">
                Questions about these terms can be sent to{" "}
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
