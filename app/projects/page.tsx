import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Projects & case studies | InvoTech Global Solution"
};

export default function ProjectsPage() {
  return (
    <section className="bg-white py-12">
      <div className="container space-y-6">
        <header>
          <h1 className="text-2xl font-semibold text-slate-900">Projects & case studies</h1>
          <p className="mt-2 text-sm text-slate-600">
            A snapshot of starter, intermediate, and advanced projects delivered for clients.
          </p>
        </header>
        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.id} className="glass-card p-4 text-sm">
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                {project.level} project
              </div>
              <h2 className="mt-1 text-sm font-semibold text-slate-900">{project.name}</h2>
              <p className="mt-2 text-xs text-slate-600 line-clamp-3">{project.description}</p>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-4 inline-flex text-xs font-semibold text-brand-600"
              >
                View case study →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
