import Link from "next/link";
import { services } from "@/data/services";

export const metadata = {
  title: "Services | InvoTech Global Solution"
};

export default function ServicesPage() {
  const basic = services.filter((s) => s.tier === "Basic");
  const mid = services.filter((s) => s.tier === "Mid-Level");
  const enterprise = services.filter((s) => s.tier === "Enterprise");

  const groups = [
    { label: "Basic / Starting Services", items: basic },
    { label: "Mid-Level Services", items: mid },
    { label: "Enterprise Services", items: enterprise }
  ];

  return (
    <section className="bg-white py-12">
      <div className="container space-y-8">
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">Services</h1>
          <p className="mt-2 text-sm text-slate-600">
            Structured engagement models from foundational builds to full digital transformation.
          </p>
        </header>
        {groups.map((group) =>
          group.items.length ? (
            <div key={group.label}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                {group.label}
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {group.items.map((svc) => (
                  <article key={svc.id} className="glass-card p-4 text-sm">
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
                      View service details →
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          ) : null
        )}
      </div>
    </section>
  );
}
