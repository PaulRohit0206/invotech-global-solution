import { notFound } from "next/navigation";
import { posts } from "@/data/posts";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default function BlogPostPage({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <section className="bg-white py-12">
      <div className="container max-w-3xl space-y-4 text-sm text-slate-700">
        <div className="text-[11px] uppercase tracking-wide text-slate-500">{post.category}</div>
        <h1 className="text-2xl font-semibold text-slate-900">{post.title}</h1>
        <p className="text-[11px] text-slate-500">
          Published on {new Date(post.publishedAt).toLocaleDateString()}
        </p>
        <p className="mt-2">{post.body}</p>
      </div>
    </section>
  );
}
