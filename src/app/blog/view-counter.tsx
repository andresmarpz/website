import { cacheLife } from "next/cache";
import { getPostViews } from "~/lib/get-post-views";

interface Props {
  slug: string;
}

export default async function ViewCounter({ slug }: Props) {
  "use cache";

  cacheLife({ stale: 5, revalidate: 30, expire: 600 });

  const views = await getPostViews(slug);
  if (views === null) return null;
  return (
    <span>
      {views} {views === 1 ? "view" : "views"} ·{" "}
    </span>
  );
}
