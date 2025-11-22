import Link from "next/link";
import { products } from "@/data/products";

export const metadata = {
  title: "Products | InvoTech Global Solution"
};

export default function ProductsPage() {
  return (
    <section className="bg-white py-12">
      <div className="container space-y-6">
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">SaaS products</h1>
          <p className="mt-2 text-sm text-slate-600">
            Ready-made SaaS building blocks you can deploy, white-label, or extend.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <article key={product.id} className="glass-card p-4 text-sm">
              <h2 className="text-sm font-semibold text-slate-900">{product.name}</h2>
              <p className="mt-1 text-xs text-slate-600">{product.tagline}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[11px] text-slate-500">
                {product.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                href={`/products/${product.slug}`}
                className="mt-4 inline-flex text-xs font-semibold text-brand-600"
              >
                View product page →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
