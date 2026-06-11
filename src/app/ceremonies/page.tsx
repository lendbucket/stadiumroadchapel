import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import BreadcrumbSchema from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Weddings and Ceremonies | Stadium Road Chapel",
  description:
    "Plan your wedding, quinceanera blessing, or memorial service at Stadium Road Chapel in Alice, Texas. A warm, non-denominational space opening by 2027. All are welcome.",
  alternates: { canonical: `${SITE_URL}/ceremonies` },
  openGraph: {
    title: "Weddings and Ceremonies | Stadium Road Chapel",
    description: "Plan your wedding, quinceanera blessing, or memorial service at Stadium Road Chapel in Alice, Texas. A warm, non-denominational space opening by 2027. All are welcome.",
    url: `${SITE_URL}/ceremonies`,
  },
  twitter: {
    card: "summary",
    title: "Weddings and Ceremonies | Stadium Road Chapel",
    description: "Plan your wedding, quinceanera blessing, or memorial service at Stadium Road Chapel in Alice, Texas. A warm, non-denominational space opening by 2027. All are welcome.",
  },
};

export default function CeremoniesPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Ceremonies", href: "/ceremonies" }]} />
      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight max-w-3xl">
            Weddings, Quinceaneras, and Memorials in Alice, TX
          </h1>
          <p className="mt-4 text-limestone-200 font-body text-lg max-w-2xl leading-relaxed">
            When the chapel opens, it will be a place for the ceremonies that
            mark the most important moments in your life.
          </p>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <div className="container-wide">
          <div className="bg-sand-50 rounded-2xl p-6 sm:p-8 border border-sand-200 mb-12">
            <p className="text-oak-500 font-body leading-relaxed text-center max-w-2xl mx-auto">
              {SITE_NAME} is currently under development with a target opening
              by 2027. The ceremonies described below reflect what we intend to
              offer. If you are interested in holding a ceremony at the chapel,
              please reach out and we will keep you informed as plans develop.
            </p>
          </div>

          <div className="space-y-16">
            {/* Weddings */}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6">
                Weddings
              </h2>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-4">
                Getting married in Alice should not mean settling for a venue
                that does not feel right. {SITE_NAME} will offer a
                non-denominational space for couples of any background to
                celebrate their wedding day.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-4">
                Whether you want a traditional ceremony, something simple and
                personal, or a gathering that reflects your own traditions, the
                chapel will be a warm and welcoming place to say your vows. The
                building will be designed with ceremonies in mind, with room for
                your family and guests.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg">
                No denominational requirements. Your wedding, your way.
              </p>
            </div>

            {/* Quinceanera Blessings */}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6">
                Quinceanera Blessings
              </h2>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-4">
                The quinceanera is one of the most meaningful traditions in South
                Texas. It marks a young woman turning fifteen and stepping into
                a new chapter of her life, surrounded by family and faith.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-4">
                {SITE_NAME} will be a place where families can hold the
                blessing portion of a quinceanera celebration. The chapel is
                non-denominational, which means families from any faith
                background are welcome to use the space and bring their own
                traditions.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg">
                This is a milestone that matters deeply in this community. The
                chapel will honor that.
              </p>
            </div>

            {/* Memorials */}
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-oak mb-6">
                Memorial Services
              </h2>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-4">
                When someone you love passes, you need a place to gather. A
                place that is quiet, respectful, and open to however your family
                needs to grieve and remember.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg mb-4">
                {SITE_NAME} will offer that space. Memorial services at the
                chapel will be conducted with care and without denominational
                restrictions. The service can follow your family&apos;s traditions,
                your loved one&apos;s wishes, or simply be a place where people who
                cared about that person can sit together.
              </p>
              <p className="text-oak-500 font-body leading-relaxed text-lg">
                There is no right way to say goodbye. The chapel will be there
                for whatever you need.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="font-display text-3xl font-bold text-oak">
            Interested in a Ceremony?
          </h2>
          <p className="mt-4 text-oak-500 font-body text-lg max-w-xl mx-auto">
            The chapel is still being built, but we would like to hear from
            you. Reach out and we will keep you updated as plans come together.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="btn-primary text-base px-8 py-4"
            >
              Get in Touch
            </Link>
            <Link href="/the-building" className="btn-outline text-base px-8 py-4">
              See the Building Plan
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
