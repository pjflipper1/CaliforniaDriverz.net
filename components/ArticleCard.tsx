import Link from "next/link";
import type { ArticleMeta } from "@/lib/blog";

type ArticleCardProps = Pick<
  ArticleMeta,
  "slug" | "title" | "excerpt" | "date" | "category"
>;

export default function ArticleCard({
  slug,
  title,
  excerpt,
  date,
  category,
}: ArticleCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="article-card">
      <span className="article-card-category">{category}</span>
      <h2 className="article-card-title">{title}</h2>
      <p className="article-card-excerpt">{excerpt}</p>
      <span className="article-card-date">{date}</span>
    </Link>
  );
}
