import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import BreadcrumbSchema from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Serving Alice, TX | Stadium Road Chapel",
  description:
    "Stadium Road Chapel serves Alice, Jim Wells County, and a dozen South Texas communities. Learn how the chapel plans to support families from Ben Bolt to Corpus Christi.",
  alternates: { canonical: `${SITE_URL}/community` },
  openGraph: {
    title: "Serving Alice, TX | Stadium Road Chapel",
    description: "Stadium Road Chapel serves Alice, Jim Wells County, and a dozen South Texas communities. Learn how the chapel plans to support families from Ben Bolt to Corpus Christi.",
    url: `${SITE_URL}/community`,
  },
  twitter: {
    card: "summary",
    title: "Serving Alice, TX | Stadium Road Chapel",
    description: "Stadium Road Chapel serves Alice, Jim Wells County, and a dozen South Texas communities. Learn how the chapel plans to support families from Ben Bolt to Corpus Christi.",
  },
};

const COMMUNITIES = [
  {
    name: "Ben Bolt",
    drive: "about 15 minutes northwest of Alice",
    description:
      "Ben Bolt is a small community in Jim Wells County with deep ties to the land. The families here have been ranching and farming for generations, and many of them make the drive into Alice for school, work, and church. A chapel on Stadium Road is one more reason to make that trip.",
  },
  {
    name: "San Diego",
    drive: "about 20 minutes west on Highway 44",
    description:
      "San Diego is the county seat of Duval County, just down Highway 44 from Alice. It is a proud town with a rich history and strong family roots. People in San Diego and Alice have always been connected by the road between them, and Stadium Road Chapel is meant to serve both communities.",
  },
  {
    name: "Orange Grove",
    drive: "about 20 minutes northeast on Highway 359",
    description:
      "Orange Grove sits in Jim Wells County northeast of Alice, along Highway 359. It is a tight-knit community where ranching and agriculture still drive the local economy. Families from Orange Grove regularly come into Alice, and the chapel will be a welcoming stop on a road they already know.",
  },
  {
    name: "Premont",
    drive: "about 20 minutes south on US 281",
    description:
      "Premont is a small town in Jim Wells County, south of Alice on US 281. It is the kind of place where everyone knows everyone, and the community looks out for its own. The drive to Alice is short, and a new chapel on Stadium Road adds one more connection between these two towns.",
  },
  {
    name: "Sandia and Lake City",
    drive: "about 25 minutes east toward Corpus Christi",
    description:
      "Sandia and Lake City are small communities in eastern Jim Wells County, closer to the Nueces County line. People here split their time between the direction of Corpus Christi and Alice. Stadium Road Chapel will serve as a local gathering place that does not require a long drive.",
  },
  {
    name: "Agua Dulce and Banquete",
    drive: "about 30 minutes east on Highway 44",
    description:
      "Agua Dulce and Banquete sit along Highway 44 between Alice and Corpus Christi, in Nueces County. These are small, quiet communities where faith and family run deep. The chapel on Stadium Road is intended to reach families in this corridor who want a non-denominational option closer to home.",
  },
  {
    name: "Freer",
    drive: "about 40 minutes west on Highway 44",
    description:
      "Freer is the county seat of Duval County, out in the brush country west of Alice. It is an oil and ranching town where people are used to driving for what they need. Alice is where many Freer families already go for shopping, medical care, and gatherings. Stadium Road Chapel will be there for them too.",
  },
  {
    name: "Falfurrias",
    drive: "about 35 minutes south on US 281",
    description:
      "Falfurrias is the county seat of Brooks County, south of Alice on US 281. It is a town with deep ranching heritage and strong family values. The drive to Alice is one that Falfurrias families know well, and the chapel will serve as one more bridge between these two South Texas communities.",
  },
  {
    name: "Kingsville",
    drive: "about 30 minutes southeast on US 77",
    description:
      "Kingsville is home to Texas A&M University-Kingsville and the legendary King Ranch. It is the largest city in Kleberg County and a hub for students, military families, and ranching operations. Stadium Road Chapel will be a non-denominational option for Kingsville residents who want something different.",
  },
  {
    name: "Robstown and Driscoll",
    drive: "about 35 minutes northeast",
    description:
      "Robstown and Driscoll sit along US 77 in Nueces County, between Alice and Corpus Christi. Robstown is known for its cotton heritage and its annual Cottonfest. These are working communities with strong faith traditions, and Stadium Road Chapel will be within easy reach for families here.",
  },
  {
    name: "Mathis",
    drive: "about 40 minutes northeast near Lake Corpus Christi",
    description:
      "Mathis sits on the shore of Lake Corpus Christi in San Patricio County. It is a town where fishing, ranching, and community events bring people together. The drive to Alice is a familiar one for Mathis families, and the chapel will be one more gathering point in the region.",
  },
  {
    name: "Corpus Christi",
    drive: "about 45 minutes east on Highway 44",
    description:
      "Corpus Christi is the nearest major city, the commercial and cultural center of the Coastal Bend. Many families in Alice have ties to Corpus through work, medical care, and family. Stadium Road Chapel will offer a quieter, more intimate setting for Corpus residents looking for a non-denominational chapel in the South Texas countryside.",
  },
];

export default function CommunityPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Community", href: "/community" }]} />
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">
            Serving Alice and Jim Wells County
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            {SITE_NAME} is being built to serve Alice and the surrounding
            communities of South Texas. Here is how we intend to show up.
          </p>
        </div>
      </section>

      {/* Intended Community Efforts */}
      <section className="section-padding bg-limestone-50">
        <div className="container-narrow">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6">
            How We Intend to Serve
          </h2>
          <p className="text-oak-500 font-body leading-relaxed text-lg mb-6">
            The chapel is still being built, so these are intentions, not
            promises. But they reflect what we believe a chapel on Stadium Road
            should be for this community.
          </p>

          <div className="space-y-6 mb-12">
            <div className="bg-white rounded-xl p-6 border border-limestone-200">
              <h3 className="font-display text-lg font-semibold text-oak mb-2">
                A Gathering Place
              </h3>
              <p className="text-oak-500 font-body leading-relaxed">
                The chapel will be a space for worship, prayer, and community
                gatherings. Non-denominational and open to everyone, regardless
                of background or belief.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-limestone-200">
              <h3 className="font-display text-lg font-semibold text-oak mb-2">
                Life Ceremonies
              </h3>
              <p className="text-oak-500 font-body leading-relaxed">
                Weddings, quinceanera blessings, and memorial services. The
                moments that matter most deserve a place that feels right.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-limestone-200">
              <h3 className="font-display text-lg font-semibold text-oak mb-2">
                Community Support
              </h3>
              <p className="text-oak-500 font-body leading-relaxed">
                We intend to be a resource for families in need, working with
                existing organizations in Alice to support food drives, school
                supply efforts, and other community needs as they come up.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-limestone-200">
              <h3 className="font-display text-lg font-semibold text-oak mb-2">
                Youth and Families
              </h3>
              <p className="text-oak-500 font-body leading-relaxed">
                Alice is a town that values its young people. We intend to offer
                programming for youth and families, giving kids one more safe,
                positive place to go.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link href="/volunteer" className="btn-primary">
              Volunteer With Us
            </Link>
            <Link href="/donate" className="btn-outline">
              Give to the Build
            </Link>
          </div>
        </div>
      </section>

      {/* Communities We Serve */}
      <section className="section-padding bg-sand-50">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak">
              Communities We Serve
            </h2>
            <p className="mt-4 text-oak-500 font-body text-lg leading-relaxed">
              {SITE_NAME} is in Alice, but it is not just for Alice. These are
              the towns and communities across South Texas that the chapel is
              meant to reach.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {COMMUNITIES.map((community) => (
              <div
                key={community.name}
                className="bg-white rounded-xl p-6 border border-limestone-200"
              >
                <h3 className="font-display text-lg font-semibold text-oak">
                  {community.name}
                </h3>
                <p className="text-xs text-oak-400 font-body mt-1 mb-3">
                  {community.drive}
                </p>
                <p className="text-sm text-oak-500 font-body leading-relaxed">
                  {community.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="font-display text-3xl font-bold">
            Get Involved
          </h2>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-xl mx-auto">
            Whether you live in Alice or anywhere in South Texas, there is a
            way to be part of this project.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/volunteer"
              className="btn-primary text-base px-8 py-4"
            >
              Volunteer
            </Link>
            <Link
              href="/donate"
              className="btn-outline border-limestone-300 text-limestone-100 hover:bg-limestone-100 hover:text-oak text-base px-8 py-4"
            >
              Give to the Build
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
