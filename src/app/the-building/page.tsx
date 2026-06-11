import type { Metadata } from "next";
import Link from "next/link";
import { ADDRESS, SITE_URL, TAX_LANGUAGE } from "@/lib/constants";
import BreadcrumbSchema from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "The Chapel Building | Stadium Road Chapel",
  description:
    "The building plan for Stadium Road Chapel in Alice, Texas. A 1.18-acre site across from the new Alice Memorial Stadium, with a target chapel completion by 2027.",
  alternates: { canonical: `${SITE_URL}/the-building` },
  openGraph: {
    title: "The Chapel Building | Stadium Road Chapel",
    description: "The building plan for Stadium Road Chapel in Alice, Texas. A 1.18-acre site across from the new Alice Memorial Stadium, with a target chapel completion by 2027.",
    url: `${SITE_URL}/the-building`,
  },
  twitter: {
    card: "summary",
    title: "The Chapel Building | Stadium Road Chapel",
    description: "The building plan for Stadium Road Chapel in Alice, Texas. A 1.18-acre site across from the new Alice Memorial Stadium, with a target chapel completion by 2027.",
  },
};

export default function TheBuildingPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "The Building", href: "/the-building" }]} />
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Building a Chapel in Alice, TX by 2027
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            1.18 acres on Stadium Road, across from the new Alice Memorial Stadium. Here
            is what we are building and where things stand.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6">
                The Site
              </h2>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
                The chapel site is 1.18 acres at {ADDRESS.full}, directly across
                Stadium Road from the new Alice Memorial Stadium. It is flat, open
                land in Jim Wells County with room to build and room to grow.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
                This location was chosen because it is already a landmark. Every
                family in Alice knows Stadium Road. The stadium across the street
                is where this town has gathered for decades. The chapel will be
                that same kind of place, just quieter.
              </p>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6 mt-12">
                Construction Approach
              </h2>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
                The chapel will be built to serve this community for generations.
                The design and construction details are still being developed.
                What we can say is that the building will be sized for a
                congregation and community gatherings, accessible, and built to
                handle South Texas weather.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
                We intend to work with local contractors and tradespeople
                whenever possible. This is a building for Alice, and we want
                the people of Alice involved in putting it up.
              </p>
            </div>

            <div>
              <div className="bg-sand-100 rounded-2xl p-6 sm:p-8 border border-sand-200">
                <h3 className="font-display text-xl font-semibold text-oak mb-6">
                  Building Milestones
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-gold" />
                    <div>
                      <p className="font-body font-semibold text-oak">
                        Land Acquired
                      </p>
                      <p className="text-sm text-oak-400 font-body">
                        1.18 acres secured at {ADDRESS.full}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-gold" />
                    <div>
                      <p className="font-body font-semibold text-oak">
                        Fundraising Underway
                      </p>
                      <p className="text-sm text-oak-400 font-body">
                        Founding Builders program open for early supporters
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-limestone-300" />
                    <div>
                      <p className="font-body font-semibold text-oak-300">
                        Design Phase
                      </p>
                      <p className="text-sm text-oak-300 font-body">
                        Architectural plans and permitting
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-limestone-300" />
                    <div>
                      <p className="font-body font-semibold text-oak-300">
                        Site Preparation
                      </p>
                      <p className="text-sm text-oak-300 font-body">
                        Grading, utilities, and foundation
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-limestone-300" />
                    <div>
                      <p className="font-body font-semibold text-oak-300">
                        Construction
                      </p>
                      <p className="text-sm text-oak-300 font-body">
                        Target completion by 2027
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-limestone-300" />
                    <div>
                      <p className="font-body font-semibold text-oak-300">
                        Doors Open
                      </p>
                      <p className="text-sm text-oak-300 font-body">
                        First services and gatherings
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-limestone-100 rounded-xl p-6 border border-limestone-200 mt-6">
                <p className="text-xs text-oak-400 font-body leading-relaxed">
                  Timeline is a target, not a guarantee. Construction schedules
                  depend on fundraising progress, permitting, weather, and
                  contractor availability. We will share updates honestly as
                  things develop on our{" "}
                  <Link
                    href="/news"
                    className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
                  >
                    News page
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="font-display text-3xl font-bold">
            Help Build This Chapel
          </h2>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-xl mx-auto">
            Every gift during the building phase goes directly toward putting
            this chapel on the ground. Your support right now is the foundation.
          </p>
          <Link
            href="/donate"
            className="btn-primary text-base px-8 py-4 mt-8"
          >
            Give to the Build
          </Link>
          <p className="mt-4 text-xs text-limestone-400 font-body max-w-md mx-auto">
            {TAX_LANGUAGE}
          </p>
        </div>
      </section>
    </>
  );
}
