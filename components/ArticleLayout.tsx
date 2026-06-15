import Link from "next/link";
import ArticleTitle from "@/components/ArticleTitle";
import RelatedArticles from "@/components/RelatedArticles";
import type { ArticleMeta } from "@/lib/blog";

type ArticleLayoutProps = {
  article: ArticleMeta;
  children: React.ReactNode;
};

export default function ArticleLayout({ article, children }: ArticleLayoutProps) {
  return (
    <article className="screen article-page">
      <Link href="/blog" className="article-back">
        ← Back to blog
      </Link>
      <ArticleTitle {...article} />
      <div className="article-body">{children}</div>
      <RelatedArticles currentSlug={article.slug} />
    </article>
  );
}
