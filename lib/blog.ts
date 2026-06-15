export type ArticleMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
};

export const articles: ArticleMeta[] = [
  {
    slug: "california-speed-limits",
    title: "California Speed Limits: What Every New Driver Should Know",
    excerpt:
      "Basic speed law, posted limits, and when you need to slow down even without a sign.",
    date: "June 2, 2026",
    category: "Rules of the Road",
  },
  {
    slug: "dmv-written-test-tips",
    title: "How to Prepare for the California DMV Written Test",
    excerpt:
      "A practical study plan for the Class C knowledge test — what to review and what to skip.",
    date: "May 18, 2026",
    category: "Study Tips",
  },
  {
    slug: "right-of-way-basics",
    title: "Right-of-Way Basics at Intersections and Crosswalks",
    excerpt:
      "Who goes first at stops, lights, and unmarked crossings — explained in plain English.",
    date: "May 4, 2026",
    category: "Rules of the Road",
  },
];

export function getArticle(slug: string): ArticleMeta | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(
  currentSlug: string,
  limit = 2
): ArticleMeta[] {
  return articles.filter((a) => a.slug !== currentSlug).slice(0, limit);
}
