import Link from "next/link";
import { posts } from "@/data/posts";

export const metadata = {
  title: "Insights & articles | InvoTech Global Solution"
};

export default function BlogIndexPage() {
  return (
    <section className="bg-white py-12">
      <div className="container space-y-6">
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">Insights & articles</h1>
          <p className="mt-2 text-sm text-slate-600">
            Curated insights on cloud, AI, software delivery, and scaling technology organizations.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.slug} className="glass-card p-4 text-sm">
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                {post.category}
              </div>
              <h2 className="mt-1 text-sm font-semibold text-slate-900">{post.title}</h2>
              <p className="mt-2 text-xs text-slate-600 line-clamp-3">{post.excerpt}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex text-xs font-semibold text-brand-600"
              >
                Read article →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
