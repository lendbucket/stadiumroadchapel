export interface GivingTier {
  name: string;
  slug: string;
  oneTime: string;
  monthly: string;
  description: string;
}

export const FOUNDING_BUILDERS_TIERS: GivingTier[] = [
  {
    name: "Cornerstone Builders",
    slug: "cornerstone",
    oneTime: "$5,000 and above",
    monthly: "$425/month for 12 months",
    description:
      "The cornerstone is the first stone laid. Cornerstone Builders make the largest early commitment to this chapel and its future in Alice.",
  },
  {
    name: "Beam Builders",
    slug: "beam",
    oneTime: "$1,000 to $4,999",
    monthly: "$85/month for 12 months",
    description:
      "Beams carry the weight of the structure. Beam Builders provide the critical support that holds this project together.",
  },
  {
    name: "Foundation Builders",
    slug: "foundation",
    oneTime: "$250 to $999",
    monthly: "$25/month for 12 months",
    description:
      "A strong foundation holds everything above it. Foundation Builders give this chapel solid ground to stand on.",
  },
  {
    name: "Friends of the Chapel",
    slug: "friends",
    oneTime: "Every gift of any size",
    monthly: "Any amount monthly",
    description:
      "Every gift matters equally in purpose. Friends of the Chapel are the people who showed up when it counted, regardless of the amount.",
  },
];

export const DONATION_AMOUNTS = [25, 50, 100, 250, 500, 1000] as const;

export const RECOGNITION_LANGUAGE =
  "Founding Builders are recognized only with the donor's written consent. Every gift matters equally in purpose. Donors may choose to remain anonymous at any time.";
