export default function Security() {
  const points = [
    "Least privilege access",
    "Approvals for anything external or data-changing",
    "Data minimisation (no raw dumps to the model)",
    "Audit logs for every run",
    "No auto-send by default",
  ];

  return (
    <section className="section-space border-b border-line bg-surface">
      <div className="section-wrap">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Security</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {points.map((point) => (
            <li key={point} className="card p-4 text-slate">
              - {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
