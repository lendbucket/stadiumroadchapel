export const SITE_NAME = "Stadium Road Chapel";
export const SITE_URL = "https://www.stadiumroadchapel.com";
export const SITE_DESCRIPTION =
  "Stadium Road Chapel is a non-denominational chapel being built in Alice, Texas, across from the new Alice Memorial Stadium. Doors planned for 2027. All are welcome.";

export const ADDRESS = {
  street: "150 Stadium Dr",
  city: "Alice",
  state: "TX",
  zip: "78332",
  full: "150 Stadium Dr, Alice, TX 78332",
  county: "Jim Wells County",
};

export const CONTACT_EMAIL = "inquiry@stadiumroadchapel.com";
export const CONTACT_PHONE = "540-447-9432";
export const LEGAL_ENTITY = "Stadium Road Chapel";

export interface NavLink {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
}

export const NAV_LINKS: NavLink[] = [
  { href: "/our-story", label: "Our Story" },
  { href: "/the-building", label: "The Building" },
  { href: "/visit", label: "Visit" },
  { href: "/ceremonies", label: "Ceremonies" },
  {
    href: "/community",
    label: "Community",
    children: [
      { href: "/community", label: "Serving Alice" },
      { href: "/volunteer", label: "Volunteer" },
      { href: "/prayer", label: "Prayer Requests" },
      { href: "/news", label: "News" },
    ],
  },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const FOOTER_LINKS = {
  chapel: [
    { href: "/our-story", label: "Our Story" },
    { href: "/the-building", label: "The Building" },
    { href: "/visit", label: "Visit" },
    { href: "/ceremonies", label: "Ceremonies" },
    { href: "/community", label: "Community" },
  ],
  connect: [
    { href: "/contact", label: "Contact" },
    { href: "/prayer", label: "Prayer Requests" },
    { href: "/volunteer", label: "Volunteer" },
    { href: "/news", label: "News" },
    { href: "/donate", label: "Give" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms" },
    { href: "/donation-terms", label: "Donation Terms" },
  ],
} as const;

export const TAX_LANGUAGE =
  "Stadium Road Chapel is a Texas nonprofit organization. Donors should consult a tax advisor regarding the deductibility of contributions.";

export const INDEPENDENCE_LINE =
  "Stadium Road Chapel is an independent, non-denominational house of worship. We are not affiliated with, sponsored by, or endorsed by Alice ISD, Alice High School, or Alice Memorial Stadium.";
