export interface NewsPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  content: string;
}

export const NEWS_POSTS: NewsPost[] = [
  {
    slug: "the-road-to-2027",
    title: "The Road to 2027: Building Timeline",
    date: "2026-04-15",
    summary:
      "From land acquisition to doors opening, here is the building timeline for Stadium Road Chapel in Alice, Texas, with a target completion in 2027.",
    content: `The land is secured. The next question everyone asks is: when do we start building, and when do the doors open?

Here is where things stand and where they are headed.

The 1.18-acre site at 150 Stadium Dr was acquired in early 2026. It sits directly across from the new Alice Memorial Stadium, on a road that everyone in this town knows. The property is clear, flat, and ready for construction.

The next milestone is groundbreaking. Before we can break ground, the chapel needs architectural plans, engineering, and permits through Jim Wells County. We are working through that process now.

After groundbreaking comes construction: foundation, walls, roof, interior. The target is to have the chapel completed and ready to open its doors by 2027.

That timeline is a target, not a guarantee. Construction schedules depend on fundraising progress, permitting, weather, and contractor availability. We will not rush this. The building needs to be done right, because it is going to serve this town for a long time.

What you can do right now is help us get there. Every gift through our Donate page goes directly toward the build. Every volunteer who signs up on our Volunteer page brings us closer. And every person who follows along through this News page or signs up for email updates on our Contact page makes this project stronger.

The road to 2027 starts on Stadium Road. We are glad you are here for it.`,
  },
  {
    slug: "why-alice-needs-this-chapel",
    title: "Why Alice Needs This Chapel",
    date: "2026-03-10",
    summary:
      "Alice is a town built on ranching, oil, and Friday night football. Here is why a new non-denominational chapel belongs across from the stadium.",
    content: `Alice, Texas is the kind of place where people still know their neighbors. It is a ranching and oil town in Jim Wells County, the seat of county government, and the hub of South Texas. People here work hard, raise families, and show up for each other.

But like a lot of small towns across Texas, Alice has seen changes. Young people leave for bigger cities. Businesses close. The things that hold a community together can start to thin out.

A chapel on Stadium Road is not going to fix all of that. But it can be one more gathering point, one more place where people come together. Non-denominational means exactly what it sounds like: no denomination, no barriers, everyone welcome. Whether you grew up going to church every Sunday or you have not been in years, there is a seat for you here.

The name comes from the road. Stadium Road is a street that every family in Alice knows. The new Alice Memorial Stadium across the road is where this town comes together on Friday nights. We want the chapel to be that same kind of gathering place, just a quieter one.

The land has been secured, and we are working toward the next steps. Follow along through our News page or sign up for updates on the Contact page.`,
  },
  {
    slug: "chapel-site-secured",
    title: "Chapel Site Secured on Stadium Road",
    date: "2026-02-14",
    summary:
      "The land for Stadium Road Chapel has been secured at 150 Stadium Dr in Alice, Texas, directly across from the new Alice Memorial Stadium.",
    content: `The land is in hand. Stadium Road Chapel has secured its building site at 150 Stadium Dr in Alice, Texas, right across the road from the new Alice Memorial Stadium.

This location was chosen for a simple reason: it is a piece of ground that people in Alice already know. Stadium Road is one of those streets that everyone in town has driven down at some point, whether heading to a Friday night game, cutting through to the highway, or just running errands.

The site is 1.18 acres of flat, open land with plenty of room to build. The property is in Jim Wells County, about 45 miles west of Corpus Christi in the heart of South Texas.

This is the first real step. There is no building yet, no construction timeline, and no opening date to announce. What we have is a place to build, and that matters.

If you want to follow along as this project moves forward, you can sign up for email updates on our Contact page or check back here for news.`,
  },
];

export function getNewsPost(slug: string): NewsPost | undefined {
  return NEWS_POSTS.find((post) => post.slug === slug);
}

export function getAllNewsSlugs(): string[] {
  return NEWS_POSTS.map((post) => post.slug);
}
