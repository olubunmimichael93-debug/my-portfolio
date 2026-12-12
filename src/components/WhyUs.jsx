const reasons = [
  ["Solutions, not templates","Every build is shaped around your business, not a pre-made theme."],
  ["Full digital coverage","Software, web, design, SEO and branding in one place."],
  ["Modern engineering","Clean, maintainable code and performance that holds up over time."],
  ["Straightforward collaboration","Clear communication, realistic timelines and no unnecessary jargon."],
];
export default function WhyUs() {
  return (
    <section className="section why" id="why" style={{background:"var(--surface)"}}>
      <div className="container">
        <p className="eyebrow">Why Nexora</p>
        <h2>Why choose us</h2>
        <div className="why-grid">
          {reasons.map(([title, desc]) => (
            <div className="why-item" key={title}><h3>{title}</h3><p>{desc}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
