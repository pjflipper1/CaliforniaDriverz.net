import ArticleLayout from "@/components/ArticleLayout";
import { getArticle } from "@/lib/blog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

const article = getArticle("right-of-way-basics");

export const metadata: Metadata = {
  title: article?.title ?? "Article",
};

export default function RightOfWayBasicsPage() {
  if (!article) notFound();

  return (
    <ArticleLayout article={article}>
      <p>
        Right-of-way rules tell you who should go first when paths cross. They do not
        give you the right to force your way through — you must still avoid a crash
        even when you have priority.
      </p>

      <h2>Four-way stops</h2>
      <p>
        The first vehicle to stop at the intersection goes first. If two vehicles
        arrive at the same time, the driver on the <strong>left</strong> yields to the
        driver on the <strong>right</strong>.
      </p>

      <h2>Uncontrolled intersections</h2>
      <p>
        Slow down when you cannot see cross traffic. Yield to any vehicle that reached
        the intersection before you, and to vehicles on your right if you arrive
        together.
      </p>

      <h2>Pedestrians</h2>
      <p>
        Yield to pedestrians in marked or unmarked crosswalks. Do not pass a vehicle
        stopped at a crosswalk — they may be waiting for someone crossing.
      </p>

      <h2>Emergency vehicles</h2>
      <p>
        Pull to the right edge of the road and stop when you see or hear a siren or
        flashing red lights. Stay stopped until the emergency vehicle has passed.
      </p>
    </ArticleLayout>
  );
}
