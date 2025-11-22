import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-white py-12">
      <div className="container">
        <h2 className="mb-4 text-xl font-semibold text-slate-900 md:text-2xl">
          What our clients say
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <article key={t.id} className="glass-card p-4 text-sm">
              <p className="text-xs text-slate-700">“{t.quote}”</p>
              <div className="mt-3 text-[11px] font-semibold text-slate-900">
                {t.client}
                <span className="ml-1 font-normal text-slate-500">• {t.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
