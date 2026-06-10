import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, ADDRESS, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Stadium Road Chapel in Alice, TX",
  description:
    "Stadium Road Chapel is a non-denominational chapel being built at 150 Stadium Dr in Alice, Texas. Learn about the vision behind a new gathering place for South Texas.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            About {SITE_NAME} in Alice
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            A non-denominational chapel being built on a road this town already
            knows.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-narrow">
          <div className="prose-custom">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6">
              The Vision
            </h2>
            <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
              {SITE_NAME} is a new house of worship being built at{" "}
              {ADDRESS.full}, directly across from the Alice Coyotes stadium.
              The chapel is non-denominational, independent, and open to
              everyone.
            </p>
            <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
              The idea is straightforward. Alice is a town that deserves a place
              where anyone can walk in, sit down, and be welcome. No membership
              requirements. No denominational tests. Just a chapel where people
              from all backgrounds can come together.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6 mt-12">
              Why Stadium Road
            </h2>
            <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
              Stadium Road is not a random location. It is one of the most
              recognized streets in Alice. Families have been driving down this
              road for generations, heading to Coyotes games, cutting through
              town, running weekend errands. The stadium across the road is
              where Alice comes together on Friday nights.
            </p>
            <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
              A chapel on this road is meant to be that same kind of gathering
              point. Somewhere that belongs to the whole town, not just one
              group.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6 mt-12">
              About Alice, Texas
            </h2>
            <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
              Alice is the county seat of Jim Wells County and the hub of South
              Texas, sitting about 45 miles west of Corpus Christi at the
              junction of US 281 and Highway 44. It is a town built on
              ranching, oil, and the kind of community where people still wave
              when they pass each other on the road.
            </p>
            <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
              The landscape is flat brush country, mesquite and huisache
              stretching in every direction under a wide-open sky. It is honest
              country, and the people who live here reflect that.
            </p>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6 mt-12">
              Where Things Stand
            </h2>
            <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
              The land has been secured. That is the first step, and it is
              done. There is no building yet, no construction timeline, and no
              opening date to announce. What exists right now is a piece of
              ground, a plan, and people who believe this town is worth
              building for.
            </p>
            <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
              Follow the project through our{" "}
              <Link
                href="/news"
                className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
              >
                News page
              </Link>
              , or sign up for email updates on the{" "}
              <Link
                href="/contact"
                className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
              >
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="font-display text-3xl font-bold text-oak">
            Be Part of the Foundation
          </h2>
          <p className="mt-4 text-oak-500 font-body text-lg max-w-xl mx-auto">
            Early supporters are the people who make everything else possible.
          </p>
          <Link
            href="/donate"
            className="btn-primary text-base px-8 py-4 mt-8"
          >
            Give to the Build
          </Link>
        </div>
      </section>
    </>
  );
}
