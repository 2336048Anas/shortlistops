export default function Pilot() {
  const included = [
    "1 workflow shipped end-to-end (highest ROI)",
    "Approvals in Slack/Teams/email",
    "Run logging (who approved what, when)",
    "KPI baseline + ROI report + rollout plan",
  ];

  const excluded = [
    "Unattended external email sending",
    "Unapproved CRM writes",
    "Payment automation",
    "Replacing your ATS/CRM",
  ];

  return (
    <section className="section-space border-b border-line bg-surface">
      <div className="section-wrap">
        <div className="card border-2 border-brand">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Submission Speed Pilot — £2,500 — 14 days</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold">Included:</h3>
              <ul className="mt-4 space-y-2 text-slate">
                {included.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold">Not included:</h3>
              <ul className="mt-4 space-y-2 text-slate">
                {excluded.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
