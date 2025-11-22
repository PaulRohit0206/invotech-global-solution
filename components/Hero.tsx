"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-hero">
      <div className="container flex flex-col gap-12 py-16 md:flex-row md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <span className="chip mb-4">
            InvoTech Global Solution • Enterprise IT & AI Services
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            Build, scale, and modernize your digital platforms for a global audience.
          </h1>
          <p className="mt-4 text-sm text-slate-600 md:text-base">
            We help enterprises modernize applications, adopt cloud, and unlock AI-driven automation —
            from strategy to production-grade delivery.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-brand-600 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white shadow-soft hover:bg-brand-700"
            >
              Schedule a strategy call
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-700 bg-white"
            >
              Explore services
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 text-[11px] text-slate-500">
            <div>
              <div className="text-sm font-semibold text-slate-900">30+ enterprise projects</div>
              <div>Delivered across 5 continents</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">Cloud & AI specialists</div>
              <div>Certified engineers & architects</div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass-card w-full max-w-md p-6"
        >
          <div className="mb-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Snapshot • Delivery Overview
          </div>
          <ul className="space-y-3 text-xs text-slate-600">
            <li>
              <span className="font-semibold text-slate-900">Cloud-native builds</span> — for
              greenfield and modernization initiatives.
            </li>
            <li>
              <span className="font-semibold text-slate-900">AI & automation programs</span> —
              reducing manual work and support overhead.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Global delivery model</span> — India-led,
              timezone aligned with North America & Europe.
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
