import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, ADDRESS, SITE_URL, INDEPENDENCE_LINE } from "@/lib/constants";
import BreadcrumbSchema from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Our Story | Stadium Road Chapel",
  description:
    "How Stadium Road Chapel came to be in Alice, Texas. Learn why a non-denominational chapel is rising across from the new Alice Memorial Stadium on a road this town knows.",
  alternates: { canonical: `${SITE_URL}/our-story` },
  openGraph: {
    title: "Our Story | Stadium Road Chapel",
    description: "How Stadium Road Chapel came to be in Alice, Texas. Learn why a non-denominational chapel is rising across from the new Alice Memorial Stadium on a road this town knows.",
    url: `${SITE_URL}/our-story`,
  },
  twitter: {
    card: "summary",
    title: "Our Story | Stadium Road Chapel",
    description: "How Stadium Road Chapel came to be in Alice, Texas. Learn why a non-denominational chapel is rising across from the new Alice Memorial Stadium on a road this town knows.",
  },
};

export default function OurStoryPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Our Story", href: "/our-story" }]} />
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            The Story of Stadium Road Chapel in Alice, Texas
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            A non-denominational chapel being built on a road this town already
            knows, for a community that deserves one more place to gather.
          </p>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="bg-sand-50 border-b border-sand-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="font-display text-xl sm:text-2xl font-bold text-gold">1.18 Acres</p>
              <p className="text-sm text-oak-500 font-body mt-1">On Stadium Road</p>
            </div>
            <div className="text-center">
              <p className="font-display text-xl sm:text-2xl font-bold text-gold">Non-Denom.</p>
              <p className="text-sm text-oak-500 font-body mt-1">All are welcome</p>
            </div>
            <div className="text-center">
              <p className="font-display text-xl sm:text-2xl font-bold text-gold">Alice, TX</p>
              <p className="text-sm text-oak-500 font-body mt-1">Jim Wells County</p>
            </div>
            <div className="text-center">
              <p className="font-display text-xl sm:text-2xl font-bold text-gold">Independent</p>
              <p className="text-sm text-oak-500 font-body mt-1">No affiliation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Narrative */}
      <section className="section-padding bg-limestone-50">
        <div className="container-narrow">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6">
            Why This Chapel, Why This Road
          </h2>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            Alice, Texas sits at the crossroads of US 281 and Highway 44, about
            45 miles west of Corpus Christi. It is the county seat of Jim Wells
            County and the hub city of South Texas. People here have made their
            living from ranching, oil, and the trades for generations. They
            raise families, watch out for their neighbors, and fill the stands
            on Friday nights when the Coyotes take the field.
          </p>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            Stadium Road is one of those streets that everyone in town knows.
            You drive it to get to the game, to cut across town, to run errands
            on the weekend. The stadium at the end of the road is where
            Alice comes together. It has been that way for decades.
          </p>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            {SITE_NAME} is being built on 1.18 acres directly across from that
            stadium, at {ADDRESS.full}. The idea is straightforward: build a
            chapel on a road this town already knows, in a spot that already
            feels like common ground.
          </p>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6 mt-12">
            What We Believe In
          </h2>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            {SITE_NAME} is non-denominational. That means exactly what it sounds
            like. No denomination, no membership tests, no barriers at the door.
            If you grew up going to church every Sunday, you are welcome. If you
            have not stepped inside one in twenty years, you are welcome too.
          </p>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            This chapel is also independent. It is not part of a denomination,
            not affiliated with a network, and not overseen by any parent
            organization. The decisions about this chapel are made right here in
            Alice, by the people who are building it.
          </p>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6 mt-12">
            Telling the Story of Alice
          </h2>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            Like a lot of small towns across Texas, Alice has seen changes.
            Young people move to bigger cities. Businesses close. The things
            that hold a community together can start to thin out over time.
          </p>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            A chapel is not going to fix all of that. But it can be one more
            gathering point, one more anchor, one more reason to feel like this
            town is being invested in rather than passed over. That matters
            here. People in Alice know the difference between someone who shows
            up and someone who talks.
          </p>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            The landscape around Alice is flat brush country. Mesquite and
            huisache stretch out in every direction under a sky that goes on
            forever. It is honest country. The people who live here reflect
            that.
          </p>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6 mt-12">
            Where Things Stand
          </h2>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            The land has been acquired. That is the first real milestone, and it
            is done. The 1.18-acre site on Stadium Road is secured and belongs
            to {SITE_NAME}.
          </p>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            There is no building yet, and we do not have a construction start
            date to announce. What we do have is a plan, a place to build, and
            people who believe this town is worth investing in.
          </p>

          {/* Milestone Timeline */}
          <div className="bg-sand-100 rounded-2xl p-6 sm:p-8 border border-sand-200 mt-8 mb-8">
            <h3 className="font-display text-xl font-semibold text-oak mb-6">
              Project Milestones
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-gold" />
                <div>
                  <p className="font-body font-semibold text-oak">Land Acquired</p>
                  <p className="text-sm text-oak-400 font-body">
                    1.18 acres at {ADDRESS.full}, directly across from the
                    new Alice Memorial Stadium
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-gold" />
                <div>
                  <p className="font-body font-semibold text-oak">
                    Founding Builders Program Launched
                  </p>
                  <p className="text-sm text-oak-400 font-body">
                    Three giving tiers for early supporters of the chapel build
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-limestone-300" />
                <div>
                  <p className="font-body font-semibold text-oak-300">
                    Design and Planning
                  </p>
                  <p className="text-sm text-oak-300 font-body">Coming next</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-limestone-300" />
                <div>
                  <p className="font-body font-semibold text-oak-300">
                    Construction
                  </p>
                  <p className="text-sm text-oak-300 font-body">Target completion by 2027</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-limestone-300" />
                <div>
                  <p className="font-body font-semibold text-oak-300">
                    Doors Open
                  </p>
                  <p className="text-sm text-oak-300 font-body">
                    First services and community gatherings
                  </p>
                </div>
              </div>
            </div>
          </div>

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

          <div className="bg-limestone-100 rounded-xl p-6 border border-limestone-200 mt-8">
            <p className="text-sm text-oak-400 font-body leading-relaxed">
              {INDEPENDENCE_LINE}
            </p>
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="font-display text-3xl font-bold">
            Be Part of the Foundation
          </h2>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-xl mx-auto">
            Early supporters are the people who make everything else possible.
            The land is ready. The next step is building.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donate"
              className="btn-primary text-base px-8 py-4"
            >
              Give to the Build
            </Link>
            <Link
              href="/visit"
              className="btn-outline border-limestone-300 text-limestone-100 hover:bg-limestone-100 hover:text-oak text-base px-8 py-4"
            >
              Visit the Site
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
