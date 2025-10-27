"use client";

import { useState } from "react";

const inquiryTypes = [
  "Product Demo",
  "Pricing",
  "Partnership",
  "Support"
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-slate-100 pb-20">
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-600">Contact</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">Talk to PaySure</h1>
          <p className="mt-6 text-lg text-slate-600">
            Whether you are a CFO, finance controller, or legal partner, we would love to show you how PaySure streamlines B2B payments.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8">
          {submitted ? (
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-slate-900">Thanks for reaching out!</h2>
              <p className="mt-3 text-sm text-slate-600">
                Our team will get back to you within one business day.
              </p>
            </div>
          ) : (
            <form
              className="grid gap-6"
              onSubmit={event => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-left text-sm font-medium text-slate-700">
                  Full Name
                  <input name="name" required className="mt-2 w-full" placeholder="Ananya Gupta" />
                </label>
                <label className="text-left text-sm font-medium text-slate-700">
                  Work Email
                  <input name="email" type="email" required className="mt-2 w-full" placeholder="you@company.com" />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-left text-sm font-medium text-slate-700">
                  Company Name
                  <input name="company" required className="mt-2 w-full" placeholder="PaySure Industries" />
                </label>
                <label className="text-left text-sm font-medium text-slate-700">
                  Inquiry Type
                  <select name="type" className="mt-2 w-full" required defaultValue="">
                    <option value="" disabled>
                      Select option
                    </option>
                    {inquiryTypes.map(type => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="text-left text-sm font-medium text-slate-700">
                Message
                <textarea name="message" required rows={4} className="mt-2 w-full" placeholder="Tell us about your workflow" />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-500 md:w-auto"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
