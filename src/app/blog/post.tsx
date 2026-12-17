import { db } from "~/db";
import { getPost } from "~/lib/get-post";
import ViewTracker from "./view-tracker";

export default async function Post({ slug }: { slug: string }) {
  "use cache";
  const { metadata, Component } = await getPost(slug);

  const date = metadata.date
    ? new Date(metadata.date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Unpublished";

  return (
    <article className="text-neutral-400">
      <h1 className="font-medium text-stone-100 [font-feature-settings:'kern','calt','case']">
        {metadata.title}
      </h1>
      <time className="mb-10 block text-[13px] text-neutral-400">{date}</time>

      <Component />
      {db && <ViewTracker slug={slug} />}
    </article>
  );
}
