"use client";

import { FormEvent, useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      company: formData.get("company"),
      message: formData.get("message"),
    };

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setSubmitted(true);
      form.reset();
    }

    setLoading(false);
  }

  return (
    <section className="section-space border-b border-line" id="contact">
      <div className="section-wrap grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Start with a Workflow Audit</h2>
          <p className="mt-3 text-slate">
            Share your biggest admin bottleneck and we&apos;ll map the highest-ROI pilot workflow.
          </p>
        </div>
        <form className="card space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Name
            </label>
            <input id="name" name="name" required className="w-full rounded-md border border-line px-3 py-2" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded-md border border-line px-3 py-2"
            />
          </div>
          <div>
            <label htmlFor="company" className="mb-1 block text-sm font-medium">
              Company
            </label>
            <input id="company" name="company" required className="w-full rounded-md border border-line px-3 py-2" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full rounded-md border border-line px-3 py-2"
            />
          </div>
          <button type="submit" className="cta-primary w-full" disabled={loading}>
            {loading ? "Sending..." : "Send message"}
          </button>
          {submitted ? <p className="text-sm text-green-700">Thanks — message received. We&apos;ll be in touch.</p> : null}
        </form>
      </div>
    </section>
  );
}
