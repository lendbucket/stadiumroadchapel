"use client";

import { useState } from "react";
import Link from "next/link";
import { NEWS_POSTS } from "@/data/news";
import { FOUNDING_BUILDERS_TIERS, RECOGNITION_LANGUAGE } from "@/data/giving";
import { FAQ_ITEMS } from "@/data/faq";
import { SITE_NAME, TAX_LANGUAGE } from "@/lib/constants";

export default function HomePage() {
  const latestNews = NEWS_POSTS.slice(0, 3);
  const faqPreview = FAQ_ITEMS.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-oak text-limestone-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-oak via-oak-800 to-oak-700" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              A Chapel Rising on Stadium Road in Alice, Texas
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-limestone-200 font-body leading-relaxed max-w-2xl">
              Across from the new Alice Memorial Stadium, a sanctuary for our
              town is being built, with doors planned to open in 2027.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/donate"
                className="btn-primary text-base px-8 py-4"
              >
                Give to the Build
              </Link>
              <Link
                href="/our-story"
                className="btn-outline border-limestone-300 text-limestone-100 hover:bg-limestone-100 hover:text-oak text-base px-8 py-4"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Founding Story with Pull Quote */}
      <section className="section-padding bg-limestone-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-oak">
                Built for This Town
              </h2>
              <p className="mt-6 text-oak-500 font-body leading-relaxed text-lg">
                Alice sits at the crossroads of US 281 and Highway 44, in the
                brush country of South Texas. It is a ranching town, an oil
                town, and a football town. People here work with their hands
                and look out for their neighbors.
              </p>
              <p className="mt-4 text-oak-500 font-body leading-relaxed text-lg">
                The new Alice Memorial Stadium across the road is where this
                town comes together on Friday nights. {SITE_NAME} will be that
                same kind of gathering place. Non-denominational, independent,
                and open to everyone who walks through the door.
              </p>
              <Link
                href="/our-story"
                className="inline-flex items-center mt-6 text-gold-600 font-body font-semibold hover:text-gold-700 transition-colors group"
              >
                Read the full story
                <svg
                  className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
            <div className="bg-sand-100 rounded-2xl p-8 sm:p-10 border border-sand-200">
              <blockquote className="font-display text-2xl sm:text-3xl font-bold text-oak leading-snug italic">
                &ldquo;A quiet place on a road everyone already knows.&rdquo;
              </blockquote>
              <p className="mt-4 text-oak-400 font-body text-sm">
                1.18 acres on Stadium Road, directly across from the new Alice
                Memorial Stadium. Non-denominational. All are welcome.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestone Timeline */}
      <section className="section-padding bg-sand-50">
        <div className="container-narrow">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-oak text-center mb-12">
            The Road to 2027
          </h2>
          <div className="space-y-0">
            {[
              {
                label: "Land Secured",
                year: "2026",
                status: "done" as const,
                detail: "1.18 acres acquired at 150 Stadium Dr, Alice, TX",
              },
              {
                label: "Groundbreaking",
                year: "",
                status: "next" as const,
                detail: "Site preparation and foundation work",
              },
              {
                label: "Walls Rise",
                year: "",
                status: "future" as const,
                detail: "Construction of the chapel structure",
              },
              {
                label: "Doors Open",
                year: "Planned 2027",
                status: "future" as const,
                detail: "First services and community gatherings",
              },
            ].map((milestone, i) => (
              <div key={i} className="flex items-start gap-4 sm:gap-6 relative pb-8 last:pb-0">
                {i < 3 && (
                  <div className="absolute left-[11px] sm:left-[13px] top-6 w-0.5 h-full bg-limestone-200" />
                )}
                <div
                  className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full mt-0.5 ${
                    milestone.status === "done"
                      ? "bg-gold"
                      : milestone.status === "next"
                      ? "bg-gold-200 border-2 border-gold"
                      : "bg-limestone-200"
                  }`}
                />
                <div className="flex-1">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <p
                      className={`font-display text-lg font-semibold ${
                        milestone.status === "future" ? "text-oak-300" : "text-oak"
                      }`}
                    >
                      {milestone.label}
                    </p>
                    {milestone.year && (
                      <span
                        className={`text-xs font-body font-semibold uppercase tracking-wider ${
                          milestone.status === "done" ? "text-gold-600" : "text-oak-300"
                        }`}
                      >
                        {milestone.year}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-sm font-body mt-1 ${
                      milestone.status === "future" ? "text-oak-300" : "text-oak-400"
                    }`}
                  >
                    {milestone.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What This Chapel Will Be - Editorial Trio */}
      <section className="section-padding bg-limestone-50">
        <div className="container-wide">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-oak text-center mb-4">
            What This Chapel Will Be
          </h2>
          <p className="text-oak-500 font-body text-lg text-center max-w-2xl mx-auto mb-12">
            Three things a chapel on Stadium Road should offer this community.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl p-8 border border-limestone-200 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-oak mb-3">
                Worship and Prayer
              </h3>
              <p className="text-oak-500 font-body leading-relaxed">
                A non-denominational space for services, prayer, and reflection.
                No membership tests, no denominational barriers. If you want to
                sit quietly or sing out loud, there is room for both.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-limestone-200 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-oak mb-3">
                Weddings, Quinceaneras, and Memorials
              </h3>
              <p className="text-oak-500 font-body leading-relaxed">
                The moments that matter most deserve a place that feels right.
                The chapel will host weddings, quinceanera blessings, and
                memorial services for families of any background.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-limestone-200 shadow-sm sm:col-span-2 lg:col-span-1">
              <h3 className="font-display text-xl font-semibold text-oak mb-3">
                Community
              </h3>
              <p className="text-oak-500 font-body leading-relaxed">
                A gathering place for Alice and Jim Wells County. Youth
                programs, family events, community support. One more anchor in
                a town that deserves to be invested in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alice and the Stadium Story */}
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-center mb-12">
            Alice and the Stadium
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <p className="font-display text-3xl sm:text-4xl font-bold text-gold">1947</p>
              <p className="text-sm text-limestone-300 font-body mt-2">
                The year the original stadium on this road was built, and Alice
                started gathering here on Friday nights
              </p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl sm:text-4xl font-bold text-gold">1.18</p>
              <p className="text-sm text-limestone-300 font-body mt-2">
                Acres secured across the road from the new Alice Memorial
                Stadium for the chapel site
              </p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl sm:text-4xl font-bold text-gold">6,000</p>
              <p className="text-sm text-limestone-300 font-body mt-2">
                Seats in the new Alice Memorial Stadium, a landmark for the
                next generation of Coyotes fans
              </p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl sm:text-4xl font-bold text-gold">2027</p>
              <p className="text-sm text-limestone-300 font-body mt-2">
                Planned year for the chapel to open its doors to the community
              </p>
            </div>
          </div>
          <p className="text-limestone-200 font-body leading-relaxed text-lg text-center max-w-3xl mx-auto">
            Stadium Road has been common ground in Alice since 1947, when the
            first stadium went up. The new Alice Memorial Stadium carries that
            tradition forward. A chapel across the road is the next chapter: a
            place where the town gathers not just on Friday nights, but every
            day of the week.
          </p>
        </div>
      </section>

      {/* Founding Builders - Deep Oak Background */}
      <section className="section-padding bg-oak-800">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-limestone-50">
              Founding Builders
            </h2>
            <p className="mt-4 text-limestone-300 font-body text-lg leading-relaxed">
              The people who give during the building phase are the foundation
              of everything that comes after. Every gift matters equally in
              purpose.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
            {FOUNDING_BUILDERS_TIERS.map((tier) => (
              <div
                key={tier.slug}
                className="bg-oak-700 rounded-2xl p-6 sm:p-8 border border-oak-600"
              >
                <h3 className="font-display text-xl font-semibold text-limestone-50 mb-2">
                  {tier.name}
                </h3>
                <p className="text-sm text-limestone-400 font-body mb-4">
                  {tier.description}
                </p>
                <div className="space-y-1">
                  <p className="text-sm font-body text-limestone-300">
                    <span className="font-semibold text-limestone-100">One-time:</span>{" "}
                    {tier.oneTime}
                  </p>
                  <p className="text-sm font-body text-limestone-300">
                    <span className="font-semibold text-limestone-100">Monthly:</span>{" "}
                    {tier.monthly}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/donate" className="btn-primary text-base px-8 py-4">
              Become a Founding Builder
            </Link>
            <p className="mt-4 text-xs text-limestone-400 font-body max-w-md mx-auto">
              {RECOGNITION_LANGUAGE}
            </p>
            <p className="mt-2 text-xs text-limestone-500 font-body max-w-md mx-auto">
              {TAX_LANGUAGE}
            </p>
          </div>
        </div>
      </section>

      {/* Email Updates Signup */}
      <section className="section-padding bg-sand-50">
        <div className="container-narrow text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-oak">
            Follow the Build
          </h2>
          <p className="mt-4 text-oak-500 font-body text-lg max-w-lg mx-auto">
            Get honest updates on the chapel project, straight to your inbox.
            No spam, no fluff. Just real progress.
          </p>
          <SubscribeForm />
        </div>
      </section>

      {/* Latest News */}
      <section className="section-padding bg-limestone-50">
        <div className="container-wide">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-oak">
              Latest News
            </h2>
            <Link
              href="/news"
              className="hidden sm:inline-flex items-center text-gold-600 font-body font-semibold hover:text-gold-700 transition-colors group"
            >
              All updates
              <svg
                className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {latestNews.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-2xl p-6 border border-limestone-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <time
                  dateTime={post.date}
                  className="text-xs font-body text-oak-400 uppercase tracking-wider"
                >
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h3 className="font-display text-lg font-semibold text-oak mt-2 mb-3">
                  <Link
                    href={`/news/${post.slug}`}
                    className="hover:text-gold-600 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="text-sm text-oak-500 font-body leading-relaxed">
                  {post.summary}
                </p>
              </article>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/news"
              className="text-gold-600 font-body font-semibold hover:text-gold-700 transition-colors"
            >
              View all updates
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="section-padding bg-sand-50">
        <div className="container-narrow">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-oak text-center mb-10">
            Common Questions
          </h2>
          <div className="space-y-4">
            {faqPreview.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-limestone-200"
              >
                <h3 className="font-display text-base font-semibold text-oak">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm text-oak-500 font-body leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/faq"
              className="inline-flex items-center text-gold-600 font-body font-semibold hover:text-gold-700 transition-colors group"
            >
              See all questions
              <svg
                className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Help Build Something That Lasts
          </h2>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-xl mx-auto leading-relaxed">
            A chapel for Alice. A place to gather, to pray, and to be part of
            something bigger than yourself.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate" className="btn-primary text-base px-8 py-4">
              Give Today
            </Link>
            <Link
              href="/contact"
              className="btn-outline border-limestone-300 text-limestone-100 hover:bg-limestone-100 hover:text-oak text-base px-8 py-4"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="mt-6 text-gold-600 font-body font-semibold">
        You are signed up. We will keep you posted.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubscribe} className="mt-8 max-w-sm mx-auto">
      {status === "error" && (
        <p className="text-red-600 font-body text-sm mb-3">
          Something went wrong. Please try again.
        </p>
      )}
      <div className="flex gap-3">
        <input
          type="email"
          required
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 px-4 py-3 rounded-lg border-2 border-limestone-200 font-body text-oak text-sm focus:border-gold focus:ring-2 focus:ring-gold-200 focus:outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-primary text-sm py-3 px-6 disabled:opacity-50"
        >
          {status === "loading" ? "..." : "Sign Up"}
        </button>
      </div>
    </form>
  );
}
