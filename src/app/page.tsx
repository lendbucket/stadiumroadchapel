import Link from "next/link";
import { NEWS_POSTS } from "@/data/news";
import { FOUNDING_BUILDERS_TIERS } from "@/data/giving";
import { SITE_NAME, ADDRESS, TAX_LANGUAGE } from "@/lib/constants";

export default function HomePage() {
  const latestNews = NEWS_POSTS.slice(0, 3);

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
              {SITE_NAME} is being built on Stadium Road, across from the
              Coyotes stadium, in the heart of a town that has always known how
              to come together. Non-denominational. All are welcome.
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

      {/* Why This Chapel */}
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
                {SITE_NAME} will be a gathering place for this community. No
                denomination, no barriers. Just a quiet place on a road
                everyone already knows.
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
              <h3 className="font-display text-xl font-semibold text-oak mb-6">
                Where We Are Today
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  <div>
                    <p className="font-body font-semibold text-oak">
                      Land Secured
                    </p>
                    <p className="text-sm text-oak-400">
                      {ADDRESS.full}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  <div>
                    <p className="font-body font-semibold text-oak">
                      Founding Builders Program Open
                    </p>
                    <p className="text-sm text-oak-400">
                      Early supporters building the foundation
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-limestone-200 text-oak-300 flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  <div>
                    <p className="font-body font-semibold text-oak-300">
                      Design and Construction
                    </p>
                    <p className="text-sm text-oak-300">Coming next</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Founding Builders */}
      <section className="section-padding bg-sand-50">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-oak">
              Founding Builders
            </h2>
            <p className="mt-4 text-oak-500 font-body text-lg leading-relaxed">
              The people who give during the building phase are laying the
              foundation for everything that comes after. Three tiers recognize
              the scale of the commitment.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {FOUNDING_BUILDERS_TIERS.map((tier) => (
              <div
                key={tier.slug}
                className="bg-white rounded-2xl p-8 border border-limestone-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="font-display text-xl font-semibold text-oak mb-2">
                  {tier.name}
                </h3>
                <p className="text-sm text-oak-400 font-body mb-4">
                  {tier.description}
                </p>
                <div className="space-y-2 mb-6">
                  <p className="text-sm font-body">
                    <span className="font-semibold text-oak">One-time:</span>{" "}
                    <span className="text-oak-500">{tier.oneTime}</span>
                  </p>
                  <p className="text-sm font-body">
                    <span className="font-semibold text-oak">Monthly:</span>{" "}
                    <span className="text-oak-500">{tier.monthly}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/donate" className="btn-primary text-base px-8 py-4">
              Become a Founding Builder
            </Link>
            <p className="mt-4 text-xs text-oak-400 font-body max-w-md mx-auto">
              {TAX_LANGUAGE}
            </p>
          </div>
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

      {/* CTA */}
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
