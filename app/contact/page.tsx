import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact InvoTech Global Solution"
};

export default function ContactPage() {
  return (
    <section className="bg-white py-12">
      <div className="container grid gap-8 md:grid-cols-[1.1fr,0.9fr]">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Contact & consultation</h1>
          <p className="mt-2 text-sm text-slate-600">
            Share a bit about your initiative — modernization, a new product, or AI & automation —
            and we will respond with a recommended next step.
          </p>
          <div className="mt-6 text-xs text-slate-600">
            <p>
              <span className="font-semibold">Email:</span> contact@invotechglobal.com
            </p>
            <p>
              <span className="font-semibold">Phone:</span> +91-00000-00000 (India) • +1-000-000-0000 (US)
            </p>
          </div>
        </div>
        <div className="glass-card p-5">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
