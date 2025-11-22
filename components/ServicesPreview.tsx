import Link from "next/link";
import { services } from "@/data/services";

export default function ServicesPreview() {
  const core = services.slice(0, 3);

  return (
    <section className="bg-white py-12">
      <div className="container">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">
              Core service capabilities
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              From foundational engineering to advanced AI and automation programs.
            </p>
          </div>
          <Link href="/services" className="text-xs font-semibold text-brand-600">
            View all services →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {core.map((svc) => (
            <article key={svc.id} className="glass-card p-4 text-sm">
              <div className="mb-1 text-[11px] uppercase tracking-wide text-slate-500">
                {svc.tier} service
              </div>
              <h3 className="text-sm font-semibold text-slate-900">{svc.name}</h3>
              <p className="mt-2 text-xs text-slate-600 line-clamp-3">{svc.overview}</p>
              <ul className="mt-3 list-disc space-y-1 pl-4 text-[11px] text-slate-500">
                {svc.features.slice(0, 3).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                href={`/services/${svc.slug}`}
                className="mt-4 inline-flex text-xs font-semibold text-brand-600"
              >
                Learn more →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
