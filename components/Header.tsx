import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-500 to-slate-900 flex items-center justify-center text-white text-sm font-semibold shadow-soft">
            IG
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-slate-900">InvoTech</span>
            <span className="text-[11px] text-slate-500">Global Solution</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
          <Link href="/services">Services</Link>
          <Link href="/products">Products</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link
            href="/contact"
            className="rounded-full bg-brand-600 px-4 py-2 text-xs font-semibold text-white shadow-soft hover:bg-brand-700"
          >
            Book a Consultation
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
