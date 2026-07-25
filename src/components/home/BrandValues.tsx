const values = [
  {
    num: '01',
    label: 'Purity',
    title: 'Uncompromised Alloys',
    desc: 'Every piece is free from lead, heavy metals, and synthetic coatings — pure copper, tin, and bronze only.',
  },
  {
    num: '02',
    label: 'Heritage',
    title: 'UNESCO Craft',
    desc: "We sustain India's Thathera and Kansaara smithing traditions — hammer-beaten, never mass-pressed.",
  },
  {
    num: '03',
    label: 'Integrity',
    title: 'Ethical Sourcing',
    desc: 'Transparent supply chains and fair practices from forge to table, supporting craft communities directly.',
  },
  {
    num: '04',
    label: 'Longevity',
    title: 'Built to Last',
    desc: 'Metalware designed for generations — recyclable, enduring, and free of disposable coatings.',
  },
] as const;

export default function BrandValues() {
  return (
    <section className="section section--values">
      <div className="container">
        <div className="values-head reveal">
          <span className="section-num">Our Philosophy</span>
          <h2>
            What we stand <em>for</em>
          </h2>
        </div>

        <div className="values reveal-stagger">
          {values.map((value) => (
            <div key={value.num} className="value">
              <div className="value-num">
                {value.num} / {value.label}
              </div>
              <h3>{value.title}</h3>
              <p>{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
