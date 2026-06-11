"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FOUNDING_BUILDERS_TIERS,
  DONATION_AMOUNTS,
  RECOGNITION_LANGUAGE,
} from "@/data/giving";
import { TAX_LANGUAGE, LEGAL_ENTITY, CONTACT_EMAIL } from "@/lib/constants";

export default function DonatePage() {
  const [amount, setAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<"one_time" | "monthly">(
    "one_time"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const effectiveAmount = amount ?? (customAmount ? Number(customAmount) : 0);

  async function handleDonate() {
    if (!effectiveAmount || effectiveAmount < 5) {
      setError("The minimum donation is $5.00.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Math.round(effectiveAmount * 100),
          frequency,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setError("Unable to connect. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Give Toward the Chapel Build in Alice, Texas
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            Every dollar goes toward building a chapel for this community.
            Your gift today puts another brick in the foundation.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Donation Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-limestone-200 shadow-sm">
                <h2 className="font-display text-2xl font-bold text-oak mb-6">
                  Choose Your Gift
                </h2>

                {/* Frequency Toggle */}
                <div className="flex rounded-lg bg-limestone-100 p-1 mb-8">
                  <button
                    onClick={() => setFrequency("one_time")}
                    className={`flex-1 py-2.5 px-4 rounded-md text-sm font-body font-semibold transition-colors ${
                      frequency === "one_time"
                        ? "bg-white text-oak shadow-sm"
                        : "text-oak-400 hover:text-oak"
                    }`}
                  >
                    One-Time Gift
                  </button>
                  <button
                    onClick={() => setFrequency("monthly")}
                    className={`flex-1 py-2.5 px-4 rounded-md text-sm font-body font-semibold transition-colors ${
                      frequency === "monthly"
                        ? "bg-white text-oak shadow-sm"
                        : "text-oak-400 hover:text-oak"
                    }`}
                  >
                    Monthly Gift
                  </button>
                </div>

                {/* Amount Selection */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {DONATION_AMOUNTS.map((preset) => (
                    <button
                      key={preset}
                      onClick={() => {
                        setAmount(preset);
                        setCustomAmount("");
                      }}
                      className={`py-3 px-4 rounded-lg border-2 text-center font-body font-semibold transition-colors ${
                        amount === preset
                          ? "border-gold bg-gold-50 text-gold-700"
                          : "border-limestone-200 text-oak hover:border-gold-300"
                      }`}
                    >
                      ${preset}
                    </button>
                  ))}
                </div>

                <div className="mb-8">
                  <label
                    htmlFor="custom-amount"
                    className="block text-sm font-body font-medium text-oak-500 mb-2"
                  >
                    Or enter a custom amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-oak-400 font-body">
                      $
                    </span>
                    <input
                      id="custom-amount"
                      type="number"
                      min="5"
                      step="1"
                      placeholder="5"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setAmount(null);
                      }}
                      className="w-full pl-8 pr-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {error && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-700 font-body">{error}</p>
                  </div>
                )}

                <button
                  onClick={handleDonate}
                  disabled={loading || !effectiveAmount}
                  className="w-full btn-primary text-base py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading
                    ? "Processing..."
                    : effectiveAmount
                    ? `Give $${effectiveAmount}${
                        frequency === "monthly" ? "/month" : ""
                      }`
                    : "Select an Amount"}
                </button>

                <p className="mt-4 text-xs text-oak-400 font-body text-center">
                  You will be redirected to Stripe for secure payment processing.
                </p>
              </div>

              {/* Check / Mail Option */}
              <div className="bg-sand-50 rounded-2xl p-6 sm:p-8 border border-sand-200 mt-6">
                <h3 className="font-display text-lg font-semibold text-oak mb-3">
                  Give by Check
                </h3>
                <p className="text-oak-500 font-body text-sm leading-relaxed">
                  Make checks payable to {LEGAL_ENTITY} and mail to:
                </p>
                <p className="text-oak font-body text-sm font-semibold mt-2">
                  {LEGAL_ENTITY}
                  <br />
                  150 Stadium Dr
                  <br />
                  Alice, TX 78332
                </p>
              </div>

              {/* In-Kind Gifts */}
              <div className="bg-sand-50 rounded-2xl p-6 sm:p-8 border border-sand-200 mt-6">
                <h3 className="font-display text-lg font-semibold text-oak mb-3">
                  In-Kind Gifts
                </h3>
                <p className="text-oak-500 font-body text-sm leading-relaxed">
                  If you have trades, materials, or labor to contribute to the
                  chapel build, we would like to hear from you. In-kind gifts
                  can make a real difference in what we are able to accomplish.
                </p>
                <p className="text-oak-500 font-body text-sm leading-relaxed mt-3">
                  Contact us at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
                  >
                    {CONTACT_EMAIL}
                  </a>{" "}
                  to discuss how your skills or resources can help.
                </p>
              </div>

              {/* Where Your Gift Goes */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-limestone-200 shadow-sm mt-6">
                <h3 className="font-display text-xl font-semibold text-oak mb-4">
                  Where Your Gift Goes
                </h3>
                <p className="text-oak-500 font-body leading-relaxed mb-4">
                  Every dollar given to Stadium Road Chapel supports three areas:
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-gold" />
                    <p className="text-oak-500 font-body text-sm leading-relaxed">
                      Construction of the chapel building
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-gold" />
                    <p className="text-oak-500 font-body text-sm leading-relaxed">
                      Preparation of the grounds
                    </p>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-gold" />
                    <p className="text-oak-500 font-body text-sm leading-relaxed">
                      The ministries and community work of Stadium Road Chapel
                    </p>
                  </li>
                </ul>
                <p className="text-oak-400 font-body text-xs leading-relaxed">
                  Financial questions are welcome at{" "}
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

            {/* Sidebar: Founding Builders */}
            <div className="lg:col-span-2">
              <div className="bg-oak rounded-2xl p-6 sm:p-8 text-limestone-100 sticky top-24">
                <h2 className="font-display text-2xl font-bold text-limestone-50 mb-2">
                  Founding Builders
                </h2>
                <p className="text-limestone-300 font-body text-sm leading-relaxed mb-6">
                  Give during the building phase and be recognized as a Founding
                  Builder when the chapel opens.
                </p>

                <div className="space-y-4">
                  {FOUNDING_BUILDERS_TIERS.map((tier) => (
                    <div
                      key={tier.slug}
                      className="bg-oak-600 rounded-xl p-5 border border-oak-500"
                    >
                      <h3 className="font-display text-base font-semibold text-limestone-50">
                        {tier.name}
                      </h3>
                      <p className="text-xs text-limestone-300 font-body mt-1">
                        {tier.oneTime} or {tier.monthly}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-xs text-limestone-400 font-body leading-relaxed">
                  {RECOGNITION_LANGUAGE}
                </p>
              </div>

              <div className="mt-6 p-6 bg-limestone-100 rounded-2xl border border-limestone-200">
                <p className="text-xs text-oak-400 font-body leading-relaxed">
                  {TAX_LANGUAGE}
                </p>
                <p className="text-xs text-oak-400 font-body leading-relaxed mt-3">
                  By donating, you agree to our{" "}
                  <Link
                    href="/donation-terms"
                    className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
                  >
                    donation terms
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
