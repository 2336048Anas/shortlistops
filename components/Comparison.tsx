export default function Comparison() {
  return (
    <section className="section-space border-b border-line">
      <div className="section-wrap">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Two delivery options</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="card">
            <h3 className="text-lg font-semibold">Track A — Claude Integration (API + workflows)</h3>
            <p className="mt-3 text-slate">
              Fast wins using your existing tools. Best for drafting, triage, summaries, reporting.
            </p>
          </article>
          <article className="card">
            <h3 className="text-lg font-semibold">Track B — Secure Action Agent (self-hosted)</h3>
            <p className="mt-3 text-slate">
              Controlled execution after approval, with allowlists and audit logs. Best for CRM updates, file ops,
              doc sending.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
