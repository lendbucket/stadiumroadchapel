import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, ADDRESS, SITE_URL } from "@/lib/constants";
import BreadcrumbSchema from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Visit Us in Alice, Texas | Stadium Road Chapel",
  description:
    "Visit the Stadium Road Chapel site at 150 Stadium Dr in Alice, Texas. See the 1.18 acres across from the new Alice Memorial Stadium where a chapel will stand by 2027.",
  alternates: { canonical: `${SITE_URL}/visit` },
  openGraph: {
    title: "Visit Us in Alice, Texas | Stadium Road Chapel",
    description: "Visit the Stadium Road Chapel site at 150 Stadium Dr in Alice, Texas. See the 1.18 acres across from the new Alice Memorial Stadium where a chapel will stand by 2027.",
    url: `${SITE_URL}/visit`,
  },
  twitter: {
    card: "summary",
    title: "Visit Us in Alice, Texas | Stadium Road Chapel",
    description: "Visit the Stadium Road Chapel site at 150 Stadium Dr in Alice, Texas. See the 1.18 acres across from the new Alice Memorial Stadium where a chapel will stand by 2027.",
  },
};

export default function VisitPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Visit", href: "/visit" }]} />
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Visit the Chapel Site in Alice, Texas
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            The land is secured. Come see where {SITE_NAME} will stand.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6">
                What You Can See Today
              </h2>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
                There is no building yet. What you will find is the land where
                the chapel will be built, an open piece of ground on Stadium
                Road in Alice. Across the road is the new Alice Memorial Stadium, a
                landmark that generations of families in this town know well.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
                You are welcome to drive by anytime. Stand on the road and look
                at the site. Picture what is coming. Then follow along as the
                project moves forward through our{" "}
                <Link
                  href="/news"
                  className="text-gold-600 hover:text-gold-700 underline underline-offset-2"
                >
                  News page
                </Link>{" "}
                and email updates.
              </p>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6 mt-12">
                Getting Here
              </h2>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-4">
                Alice is about 45 miles west of Corpus Christi on Highway 44. The
                chapel site is on Stadium Road, one of the most recognized
                streets in town. If you know how to get to the new Alice Memorial Stadium,
                you know how to get here. The site is right across the road.
              </p>

              <div className="bg-sand-100 rounded-xl p-6 border border-sand-200 mt-8">
                <h3 className="font-display text-lg font-semibold text-oak mb-2">
                  Address
                </h3>
                <address className="not-italic text-oak-500 font-body">
                  {ADDRESS.street}
                  <br />
                  {ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}
                </address>
              </div>
            </div>

            <div>
              <div className="bg-sand-100 rounded-2xl p-8 border border-sand-200">
                <h3 className="font-display text-xl font-semibold text-oak mb-4">
                  While You Are in Alice
                </h3>
                <p className="text-oak-500 font-body leading-relaxed mb-6">
                  Alice is a real South Texas town worth spending some time in.
                  Stop by a local restaurant, drive through the neighborhoods,
                  and get a feel for the community this chapel will serve.
                </p>
                <h3 className="font-display text-xl font-semibold text-oak mb-4 mt-8">
                  Stay Connected
                </h3>
                <p className="text-oak-500 font-body leading-relaxed mb-4">
                  The best way to follow the chapel build is through email
                  updates or our News page.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/contact"
                    className="btn-secondary text-sm"
                  >
                    Sign Up for Updates
                  </Link>
                  <Link href="/news" className="btn-outline text-sm">
                    Read the News
                  </Link>
                </div>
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
            Every gift brings this building closer to standing on the ground
            you just visited.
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
