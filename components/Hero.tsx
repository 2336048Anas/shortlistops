import Link from "next/link";
import { CALENDLY_URL, PILOT_PDF_URL } from "@/lib/config";

export default function Hero() {
  return (
    <section id="top" className="section-space border-b border-line">
      <div className="section-wrap">
        <p className="mb-5 text-sm font-semibold uppercase tracking-wider text-slate">ShortlistOps</p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Cut consultant admin. Speed submissions.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-slate">
          We install safe AI automations for UK recruitment agencies in 14 days. Approvals and audit logs are
          built in.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={CALENDLY_URL} className="cta-primary" target="_blank" rel="noreferrer">
            Book a 20-min Workflow Audit
          </Link>
          <Link href={PILOT_PDF_URL} className="cta-secondary" target="_blank" rel="noreferrer">
            Get the 1-page Pilot Outline (PDF)
          </Link>
        </div>
      </div>
    </section>
  );
}
