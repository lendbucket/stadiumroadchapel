import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NEWS_POSTS, getNewsPost, getAllNewsSlugs } from "@/data/news";
import { SITE_URL, SITE_NAME } from "@/lib/constants";
import BreadcrumbSchema from "@/components/Breadcrumbs";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllNewsSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.summary,
    alternates: { canonical: `${SITE_URL}/news/${slug}` },
    openGraph: {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.summary,
      url: `${SITE_URL}/news/${slug}`,
      type: "article",
      publishedTime: post.date,
    },
    twitter: {
      card: "summary",
      title: `${post.title} | ${SITE_NAME}`,
      description: post.summary,
    },
  };
}

function ArticleSchema({
  title,
  summary,
  date,
  slug,
}: {
  title: string;
  summary: string;
  date: string;
  slug: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: summary,
    datePublished: date,
    dateModified: date,
    url: `${SITE_URL}/news/${slug}`,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo-dark.png`,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getNewsPost(slug);
  if (!post) notFound();

  const currentIndex = NEWS_POSTS.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex < NEWS_POSTS.length - 1 ? NEWS_POSTS[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? NEWS_POSTS[currentIndex - 1] : null;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "News", href: "/news" },
          { name: post.title, href: `/news/${slug}` },
        ]}
      />
      <ArticleSchema
        title={post.title}
        summary={post.summary}
        date={post.date}
        slug={slug}
      />

      <section className="bg-oak text-limestone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Link
            href="/news"
            className="text-sm text-limestone-300 hover:text-gold-300 transition-colors font-body mb-4 inline-block"
          >
            Back to News
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            {post.title}
          </h1>
          <time
            dateTime={post.date}
            className="mt-4 block text-limestone-300 font-body text-sm"
          >
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>
      </section>

      <section className="section-padding bg-limestone-50">
        <article className="container-narrow">
          <div className="space-y-6">
            {post.content.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-oak-500 font-body leading-relaxed text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <nav className="mt-12 pt-8 border-t border-limestone-200 flex justify-between">
            {prevPost ? (
              <Link
                href={`/news/${prevPost.slug}`}
                className="text-gold-600 hover:text-gold-700 font-body font-semibold text-sm"
              >
                Previous: {prevPost.title}
              </Link>
            ) : (
              <span />
            )}
            {nextPost ? (
              <Link
                href={`/news/${nextPost.slug}`}
                className="text-gold-600 hover:text-gold-700 font-body font-semibold text-sm text-right"
              >
                {nextPost.title}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </article>
      </section>
    </>
  );
}
