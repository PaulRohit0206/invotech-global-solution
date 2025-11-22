import { notFound } from "next/navigation";
import { products } from "@/data/products";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default function ProductDetailPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return notFound();

  return (
    <section className="bg-white py-12">
      <div className="container max-w-4xl space-y-6 text-sm text-slate-700">
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">{product.name}</h1>
          <p className="mt-2 text-sm text-slate-600">{product.tagline}</p>
        </header>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Core features</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {product.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Business benefits</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {product.businessBenefits.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Pricing model</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {product.pricingModel.map((p) => (
              <div key={p.plan} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs font-semibold text-slate-900">{p.plan}</div>
                <div className="mt-1 text-sm font-semibold text-brand-600">{p.price}</div>
                <div className="mt-1 text-[11px] text-slate-500">
                  {p.billing.toUpperCase()} • {p.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
