import { notFound } from "next/navigation";
import { services } from "@/data/services";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return notFound();

  return (
    <section className="bg-white py-12">
      <div className="container max-w-4xl space-y-6 text-sm text-slate-700">
        <div>
          <div className="text-[11px] uppercase tracking-wide text-slate-500">
            {service.tier} service
          </div>
          <h1 className="text-2xl font-semibold text-slate-900">{service.name}</h1>
        </div>
        <p>{service.overview}</p>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Problems we address</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {service.problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Why InvoTech</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {service.whyUs.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Features</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {service.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Technologies</h2>
          <p className="mt-1 text-xs text-slate-600">{service.technologies.join(" • ")}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Typical engagement models</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {service.pricing.map((p) => (
              <div key={p.plan} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs font-semibold text-slate-900">{p.plan}</div>
                <div className="mt-1 text-sm font-semibold text-brand-600">{p.priceFrom}</div>
                <div className="mt-1 text-[11px] text-slate-500">{p.highlight}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
