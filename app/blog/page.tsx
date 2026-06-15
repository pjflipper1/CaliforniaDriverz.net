import ArticleList from "@/components/ArticleList";
import { articles } from "@/lib/blog";

export default function BlogPage() {
  return (
    <section className="screen blog-page">
      <div className="eyebrow">Blog</div>
      <h1 className="page-heading">
        Study tips & <span className="hl">road rules</span>
      </h1>
      <p className="page-lead">
        Short guides to help you understand California driving law — written for
        learners, not lawyers.
      </p>
      <div className="centerline page-line" />
      <ArticleList articles={articles} heading="Latest articles" />
    </section>
  );
}
