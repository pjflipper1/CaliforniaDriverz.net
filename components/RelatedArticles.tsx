import ArticleList from "@/components/ArticleList";
import { getRelatedArticles } from "@/lib/blog";

type RelatedArticlesProps = {
  currentSlug: string;
};

export default function RelatedArticles({ currentSlug }: RelatedArticlesProps) {
  const related = getRelatedArticles(currentSlug);

  return <ArticleList articles={related} heading="More to read" />;
}
