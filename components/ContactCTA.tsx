import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="bg-brand-600 py-10 text-white">
      <div className="container flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold md:text-2xl">
            Ready to explore a project with InvoTech Global Solution?
          </h2>
          <p className="mt-2 text-xs text-brand-100 md:text-sm">
            Share your use case and current challenges — our team will respond with a tailored
            next-step plan within one business day.
          </p>
        </div>
        <Link
          href="/contact"
          className="rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wide text-brand-700"
        >
          Contact our team
        </Link>
      </div>
    </section>
  );
}
