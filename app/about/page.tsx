export const metadata = {
  title: "About InvoTech Global Solution"
};

export default function AboutPage() {
  return (
    <section className="bg-white py-12">
      <div className="container max-w-3xl space-y-6 text-sm text-slate-700">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">About InvoTech Global Solution</h1>
          <p className="mt-2 text-xs text-slate-500 uppercase tracking-wide">VISION • MISSION • TEAM</p>
        </div>
        <p>
          InvoTech Global Solution is a technology partner for organizations that need modern,
          reliable, and scalable digital platforms. From application modernization and cloud
          adoption to AI-driven automation, we focus on solving real operational problems with
          measurable outcomes.
        </p>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Our vision</h2>
          <p className="mt-2">
            To be a trusted global engineering partner that helps enterprises unlock efficiency,
            resilience, and new revenue through technology.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Our mission</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Deliver solutions that balance innovation with operational realities.</li>
            <li>Build long-term partnerships instead of one-off projects.</li>
            <li>Invest in people, processes, and platforms that scale with our clients.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Global presence</h2>
          <p className="mt-2">
            InvoTech operates with an India-based engineering hub and delivery capabilities across
            North America and Europe through partner networks and remote-first teams.
          </p>
        </div>
      </div>
    </section>
  );
}
