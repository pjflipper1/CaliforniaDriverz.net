import ArticleCard from "@/components/ArticleCard";
import type { ArticleMeta } from "@/lib/blog";

type ArticleListProps = {
  articles: ArticleMeta[];
  heading?: string;
};

export default function ArticleList({
  articles,
  heading = "Articles",
}: ArticleListProps) {
  if (articles.length === 0) return null;

  return (
    <section className="article-list">
      <div className="section-head">
        <h2>{heading}</h2>
      </div>
      <div className="article-list-grid">
        {articles.map((article) => (
          <ArticleCard key={article.slug} {...article} />
        ))}
      </div>
    </section>
  );
}
