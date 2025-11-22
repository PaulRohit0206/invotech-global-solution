"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export default function ContactForm() {
  const [state, setState] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state)
      });
      if (res.ok) {
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-sm">
      <div>
        <label className="mb-1 block text-xs text-slate-600">Name</label>
        <input
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
          value={state.name}
          onChange={(e) => setState({ ...state, name: e.target.value })}
        />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-slate-600">Business email</label>
          <input
            required
            type="email"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
            value={state.email}
            onChange={(e) => setState({ ...state, email: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-600">Company</label>
          <input
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
            value={state.company}
            onChange={(e) => setState({ ...state, company: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs text-slate-600">Project details</label>
        <textarea
          required
          rows={4}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs"
          value={state.message}
          onChange={(e) => setState({ ...state, message: e.target.value })}
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 inline-flex items-center rounded-full bg-brand-600 px-6 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Submit inquiry"}
      </button>
      {status === "sent" && (
        <p className="text-xs text-emerald-600 mt-1">
          Thank you — our team will follow up shortly.
        </p>
      )}
      {status === "error" && (
        <p className="text-xs text-red-600 mt-1">
          Something went wrong. Please try again later or email us directly.
        </p>
      )}
    </form>
  );
}
