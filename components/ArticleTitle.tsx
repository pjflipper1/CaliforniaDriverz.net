import type { ArticleMeta } from "@/lib/blog";

type ArticleTitleProps = Pick<
  ArticleMeta,
  "title" | "date" | "category" | "excerpt"
>;

export default function ArticleTitle({
  title,
  date,
  category,
  excerpt,
}: ArticleTitleProps) {
  return (
    <header className="article-title">
      <div className="article-title-meta">
        <span className="article-title-category">{category}</span>
        <span className="article-title-date">{date}</span>
      </div>
      <h1>{title}</h1>
      {excerpt && <p className="article-title-excerpt">{excerpt}</p>}
      <div className="centerline article-title-line" />
    </header>
  );
}
