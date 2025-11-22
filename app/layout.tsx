import "@/styles/globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "InvoTech Global Solution | Enterprise IT & AI Consulting",
  description:
    "InvoTech Global Solution delivers modern IT services, cloud transformation, AI & automation solutions for global enterprises.",
  openGraph: {
    title: "InvoTech Global Solution | Enterprise IT & AI Consulting",
    description:
      "Modern IT services, cloud transformation, and AI & automation programs for global enterprises.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
