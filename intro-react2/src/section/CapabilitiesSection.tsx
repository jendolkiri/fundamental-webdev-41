const CAPABILITIES = [
  {
    title: "Brand Strategy",
    items: [
      "Brand equity audit",
      "Audience analysis",
      "Competitive review",
      "Strategic direction",
    ],
  },
  {
    title: "Brand Identity",
    items: [
      "Visual positioning",
      "Visual identity system",
      "Icon & illustration guides",
      "Brand application",
    ],
  },
  {
    title: "Communication Strategy",
    items: [
      "Verbal identity",
      "Tagline exploration",
      "Communication style guide",
      "Digital storytelling",
    ],
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="capabilities-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">CAPABILITIES</h2>
          <p className="section-subtitle">
            Combining clean fullstack engineering with structured product and
            brand thinking.
          </p>
        </div>

        <div className="capabilities-grid">
          {CAPABILITIES.map((capability) => (
            <article key={capability.title} className="capability-card">
              <h3 className="capability-title">{capability.title}</h3>
              <ul className="capability-list">
                {capability.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
