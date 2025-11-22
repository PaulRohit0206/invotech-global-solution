import Link from "next/link";
import { products } from "@/data/products";

export default function ProductsPreview() {
  const highlight = products.slice(0, 2);

  return (
    <section className="bg-slate-50 py-12">
      <div className="container">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">
              SaaS products from InvoTech
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Modular platforms built for recurring revenue, automation, and scale.
            </p>
          </div>
          <Link href="/products" className="text-xs font-semibold text-brand-600">
            View all products →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {highlight.map((product) => (
            <article key={product.id} className="glass-card p-4 text-sm">
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                SaaS platform
              </div>
              <h3 className="mt-1 text-sm font-semibold text-slate-900">{product.name}</h3>
              <p className="mt-2 text-xs text-slate-600">{product.tagline}</p>
              <ul className="mt-3 list-disc space-y-1 pl-4 text-[11px] text-slate-500">
                {product.features.slice(0, 3).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                href={`/products/${product.slug}`}
                className="mt-4 inline-flex text-xs font-semibold text-brand-600"
              >
                View product details →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
