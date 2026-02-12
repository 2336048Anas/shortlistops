export default function FAQ() {
  const faqs = [
    { q: "How fast can we start?", a: "This week." },
    { q: "Do you auto-send emails?", a: "Not by default. External sends require approval." },
    { q: "What if our ATS is locked down?", a: "We can start with inbox + docs + spreadsheets." },
    { q: "Will this replace consultants?", a: "No — it removes admin so they can place faster." },
  ];

  return (
    <section className="section-space border-b border-line">
      <div className="section-wrap">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">FAQ</h2>
        <div className="mt-8 space-y-4">
          {faqs.map((item) => (
            <article key={item.q} className="card">
              <h3 className="text-lg font-semibold">{item.q}</h3>
              <p className="mt-2 text-slate">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
