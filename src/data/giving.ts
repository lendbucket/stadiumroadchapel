export interface GivingTier {
  name: string;
  slug: string;
  oneTime: string;
  monthly: string;
  description: string;
}

export const FOUNDING_BUILDERS_TIERS: GivingTier[] = [
  {
    name: "Cornerstone Builder",
    slug: "cornerstone",
    oneTime: "$1,000 or more",
    monthly: "$100/month for 12 months or longer",
    description:
      "The cornerstone is the first stone set in a foundation. Cornerstone Builders are the earliest and most generous supporters of this chapel.",
  },
  {
    name: "Foundation Builder",
    slug: "foundation",
    oneTime: "$500 or more",
    monthly: "$50/month for 12 months or longer",
    description:
      "A strong foundation holds everything above it. Foundation Builders provide the steady support that makes this project possible.",
  },
  {
    name: "Ground Breaker",
    slug: "ground-breaker",
    oneTime: "$250 or more",
    monthly: "$25/month for 12 months or longer",
    description:
      "Every building starts when someone breaks ground. Ground Breakers step up early and help turn an open piece of land into something real.",
  },
];

export const DONATION_AMOUNTS = [25, 50, 100, 250, 500, 1000] as const;

export const RECOGNITION_LANGUAGE =
  "Founding Builders who choose to be recognized will be acknowledged in the chapel when it opens. Participation is completely voluntary, and donors may choose to remain anonymous.";
