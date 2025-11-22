export default function Footer() {
  return (
    <footer className="border-t bg-white py-8 mt-16">
      <div className="container flex flex-col gap-4 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
        <div>
          © {new Date().getFullYear()} InvoTech Global Solution. All rights reserved.
        </div>
        <div className="flex gap-4">
          <span>Global delivery centers: India • Europe • North America</span>
        </div>
      </div>
    </footer>
  );
}
