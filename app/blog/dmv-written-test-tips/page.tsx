import ArticleLayout from "@/components/ArticleLayout";
import { getArticle } from "@/lib/blog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const article = getArticle("dmv-written-test-tips");

export const metadata: Metadata = {
  title: article?.title ?? "Article",
};

export default function DmvWrittenTestTipsPage() {
  if (!article) notFound();

  return (
    <ArticleLayout article={article}>
      <p>
        The California Class C knowledge test is multiple choice. Under-18 applicants
        face 46 questions; adults 18 and over get 36. You need roughly 80–83% correct
        to pass, depending on your age group.
      </p>

      <h2>A simple study plan</h2>
      <ol>
        <li>Read the official California Driver Handbook once, cover to cover.</li>
        <li>Run a short mock exam to find weak topics.</li>
        <li>Drill those topics until you can explain each rule in your own words.</li>
        <li>Take a full mock exam under test-like conditions — no phone, no notes.</li>
      </ol>

      <h2>What to focus on</h2>
      <p>
        Right-of-way, speed limits, freeway merging, alcohol limits, and child safety
        seats show up repeatedly. Memorize numbers that appear in the handbook: BAC
        limits, following distances, and when to dim high beams.
      </p>

      <h2>Day-of tips</h2>
      <p>
        Bring acceptable ID, arrive early, and read every answer choice before
        selecting one. Many wrong answers are true in <em>some</em> situations but not
        the one the question describes.
      </p>
    </ArticleLayout>
  );
}
