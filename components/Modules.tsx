export default function Modules() {
  const modules = [
    {
      title: "CV Intake → Structured Candidate Profile",
      text: "Turn CVs into clean candidate summaries with skills tags, gaps, and questions to ask.",
    },
    {
      title: "After-Call Notes → Follow-up + CRM Draft Update",
      text: "Convert call notes into follow-up drafts and suggested CRM updates (approved before applying).",
    },
    {
      title: "Lead / Inbox Triage → Faster Responses",
      text: "Prioritise inbound leads and draft replies in your tone (approved before sending).",
    },
  ];

  return (
    <section className="section-space border-b border-line">
      <div className="section-wrap">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Automation modules agencies deploy first</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {modules.map((item) => (
            <article key={item.title} className="card">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-slate">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
