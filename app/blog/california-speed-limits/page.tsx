import ArticleLayout from "@/components/ArticleLayout";
import { getArticle } from "@/lib/blog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const article = getArticle("california-speed-limits");

export const metadata: Metadata = {
  title: article?.title ?? "Article",
};

export default function CaliforniaSpeedLimitsPage() {
  if (!article) notFound();

  return (
    <ArticleLayout article={article}>
      <p>
        California&rsquo;s <strong>Basic Speed Law</strong> says you may never drive
        faster than is safe for current conditions — even if a sign allows a higher
        number. Rain, fog, heavy traffic, and road work all mean slowing down.
      </p>

      <h2>Common posted limits</h2>
      <ul>
        <li>
          <strong>25 mph</strong> — business and residential districts, unless otherwise
          posted
        </li>
        <li>
          <strong>15 mph</strong> — alleys, blind intersections, and railroad crossings
          when you cannot see 400 feet in both directions
        </li>
        <li>
          <strong>55–65 mph</strong> — most freeways, depending on the sign
        </li>
      </ul>

      <h2>Advisory speed signs</h2>
      <p>
        Yellow curve or ramp signs show a safe speed in <em>good</em> conditions. If
        the road is wet or you are hauling a load, go slower than the number on the
        sign.
      </p>

      <blockquote>
        On the written test, &ldquo;basic speed law&rdquo; questions often trick you
        into picking the posted limit. The correct answer is usually the speed that is
        safe for conditions.
      </blockquote>
    </ArticleLayout>
  );
}
