export interface NewsPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  content: string;
}

export const NEWS_POSTS: NewsPost[] = [
  {
    slug: "chapel-site-secured",
    title: "Chapel Site Secured on Stadium Road",
    date: "2025-06-01",
    summary:
      "The land for Stadium Road Chapel has been secured at 150 Stadium Dr in Alice, Texas, directly across from the Coyotes stadium.",
    content: `The land is in hand. Stadium Road Chapel has secured its building site at 150 Stadium Dr in Alice, Texas, right across the road from the Alice Coyotes stadium.

This location was chosen for a simple reason: it is a piece of ground that people in Alice already know. Stadium Road is one of those streets that everyone in town has driven down at some point, whether heading to a Friday night game, cutting through to the highway, or just running errands.

The site sits on flat, open land with plenty of room to build. The property is in Jim Wells County, about 45 miles west of Corpus Christi in the heart of South Texas.

This is the first real step. There is no building yet, no construction timeline, and no opening date to announce. What we have is a place to build, and that matters.

If you want to follow along as this project moves forward, you can sign up for email updates on our Contact page or check back here for news.`,
  },
  {
    slug: "why-alice-needs-this-chapel",
    title: "Why Alice Needs This Chapel",
    date: "2025-06-05",
    summary:
      "Alice is a town built on ranching, oil, and Friday night football. Here is why a new non-denominational chapel belongs here.",
    content: `Alice, Texas is the kind of place where people still know their neighbors. It is a ranching and oil town in Jim Wells County, the seat of county government, and the hub of South Texas. People here work hard, raise families, and show up for each other.

But like a lot of small towns across Texas, Alice has seen changes. Young people leave for bigger cities. Businesses close. The things that hold a community together can start to thin out.

A chapel on Stadium Road is not going to fix all of that. But it can be one more gathering point, one more place where people come together. Non-denominational means exactly what it sounds like: no denomination, no barriers, everyone welcome. Whether you grew up going to church every Sunday or you have not been in years, there is a seat for you here.

The name comes from the road. Stadium Road is a street that every family in Alice knows. The Coyotes stadium across the road is where this town comes together on Friday nights. We want the chapel to be that same kind of gathering place, just a quieter one.

This project is still in its earliest stages. The land is secured, and we are working toward the next steps. Follow along through our News page or sign up for updates on the Contact page.`,
  },
  {
    slug: "founding-builders-program-announced",
    title: "Founding Builders Program Announced",
    date: "2025-06-10",
    summary:
      "Stadium Road Chapel introduces its Founding Builders giving program, recognizing early supporters who help lay the foundation.",
    content: `Every building starts with a foundation. For Stadium Road Chapel, that foundation is the people who step up early, before there are walls or a roof or a front door.

Today we are announcing the Founding Builders program. This is our way of recognizing the donors who contribute during the building phase of the chapel, before doors open for the first time.

The program has three tiers:

Cornerstone Builder: a one-time gift of $1,000 or more, or $100 per month for 12 months or longer. Foundation Builder: a one-time gift of $500 or more, or $50 per month for 12 months or longer. Ground Breaker: a one-time gift of $250 or more, or $25 per month for 12 months or longer.

Founding Builders who choose to be recognized will be acknowledged in the chapel when it opens. Participation is completely voluntary, and donors may choose to remain anonymous.

Every dollar given during this phase goes directly toward building the chapel. Stadium Road Chapel is a Texas nonprofit organization. Donors should consult a tax advisor regarding the deductibility of contributions.

To give, visit our Donate page. If you have questions about the Founding Builders program, reach out through the Contact page.`,
  },
];

export function getNewsPost(slug: string): NewsPost | undefined {
  return NEWS_POSTS.find((post) => post.slug === slug);
}

export function getAllNewsSlugs(): string[] {
  return NEWS_POSTS.map((post) => post.slug);
}
