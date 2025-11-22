import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <section className="bg-white py-12">
      <div className="container max-w-4xl space-y-6 text-sm text-slate-700">
        <header>
          <div className="text-[11px] uppercase tracking-wide text-slate-500">
            {project.level} project
          </div>
          <h1 className="text-2xl font-semibold text-slate-900">{project.name}</h1>
          <p className="mt-1 text-xs text-slate-500">Client: {project.client}</p>
        </header>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Context</h2>
          <p className="mt-2">{project.description}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Client problem</h2>
            <p className="mt-2">{project.problem}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Our solution</h2>
            <p className="mt-2">{project.solution}</p>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-slate-900">Technology stack</h2>
          <p className="mt-2 text-xs text-slate-600">{project.stack.join(" • ")}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Before</h2>
            <p className="mt-2 text-xs text-slate-600">{project.beforeImpact}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">After</h2>
            <p className="mt-2 text-xs text-slate-600">{project.afterImpact}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
