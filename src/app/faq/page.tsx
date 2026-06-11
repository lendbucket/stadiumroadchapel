import type { Metadata } from "next";
import Link from "next/link";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_URL } from "@/lib/constants";
import BreadcrumbSchema from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "FAQ | Stadium Road Chapel in Alice, TX",
  description:
    "Answers to common questions about Stadium Road Chapel in Alice, Texas. Learn about our non-denominational approach, the building timeline, giving, and how to get involved.",
  alternates: { canonical: `${SITE_URL}/faq` },
  openGraph: {
    title: "FAQ | Stadium Road Chapel in Alice, TX",
    description: "Answers to common questions about Stadium Road Chapel in Alice, Texas. Learn about our non-denominational approach, the building timeline, giving, and how to get involved.",
    url: `${SITE_URL}/faq`,
  },
  twitter: {
    card: "summary",
    title: "FAQ | Stadium Road Chapel in Alice, TX",
    description: "Answers to common questions about Stadium Road Chapel in Alice, Texas. Learn about our non-denominational approach, the building timeline, giving, and how to get involved.",
  },
};

function FAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function FAQPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "FAQ", href: "/faq" }]} />
      <FAQSchema />

      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Frequently Asked Questions About the Chapel in Alice
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            Answers to the questions we hear most about the chapel project.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-narrow">
          <div className="space-y-6">
            {FAQ_ITEMS.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-limestone-200 shadow-sm"
              >
                <h2 className="font-display text-lg font-semibold text-oak">
                  {item.question}
                </h2>
                <p className="mt-3 text-oak-500 font-body leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-oak-500 font-body text-lg mb-4">
              Still have a question?
            </p>
            <Link href="/contact" className="btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
