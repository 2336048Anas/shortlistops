export default function Pricing() {
  const tracks = [
    {
      title: "Track A packages:",
      plans: [
        "Starter £1,500–£3,000 (10–14 days, 1 workflow)",
        "Growth £4,000–£7,500 (2–3 weeks, 3 workflows)",
        "Scale £8,000–£15,000 (3–5 weeks, 6 workflows)",
      ],
    },
    {
      title: "Track B packages:",
      plans: [
        "Starter £6,000–£10,000 (2–3 weeks, 1 action workflow)",
        "Growth £12,000–£20,000 (3–5 weeks, 3 workflows)",
        "Scale £22,000–£35,000 (5–8 weeks, 6 workflows)",
      ],
    },
  ];

  return (
    <section className="section-space border-b border-line">
      <div className="section-wrap">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Pricing</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {tracks.map((track) => (
            <article key={track.title} className="card">
              <h3 className="text-lg font-semibold">{track.title}</h3>
              <ul className="mt-4 space-y-2 text-slate">
                {track.plans.map((plan) => (
                  <li key={plan}>- {plan}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
