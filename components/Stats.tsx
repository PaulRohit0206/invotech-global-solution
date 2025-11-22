export default function Stats() {
  const items = [
    { label: "Enterprise & mid-market clients", value: "25+" },
    { label: "Projects delivered", value: "60+" },
    { label: "Cloud & AI specialists", value: "40+" },
    { label: "Client satisfaction", value: "4.8/5" }
  ];

  return (
    <section className="bg-white py-10">
      <div className="container grid gap-6 text-center sm:grid-cols-2 md:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1">
            <div className="text-xl font-semibold text-brand-600">{item.value}</div>
            <div className="text-[11px] text-slate-500">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
