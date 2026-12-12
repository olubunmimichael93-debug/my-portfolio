const services = [
  ["01","Software Development","Custom software, web applications and digital platforms built around real business needs."],
  ["02","Website Development","Business websites, landing pages, corporate sites, e-commerce and web-based solutions."],
  ["03","UI/UX Design","User interface design, experience improvements and digital product design."],
  ["04","Search Engine Optimization","Technical SEO, on-page optimization, search visibility and performance improvements."],
  ["05","Digital Advertising","Online campaigns, paid promotions and advertising strategy — subject to supported platforms."],
  ["06","Video Editing & Promotional Content","Promotional videos, business adverts, social media content and brand-focused visuals."],
  ["07","Branding & Creative Design","Brand identity, graphics, visual communication and digital brand assets."],
  ["08","IT & Digital Consulting","Helping businesses identify and implement the right digital solutions."],
];
export default function Services() {
  return (
    <section className="section" id="services" style={{background:"var(--surface)",borderTop:"1px solid var(--border)",borderBottom:"1px solid var(--border)"}}>
      <div className="container">
        <p className="eyebrow">What We Do</p>
        <h2>Services</h2>
        <p className="lead">From software and websites to branding and digital strategy — we cover the full digital stack for growing businesses.</p>
        <div className="services-grid">
          {services.map(([num, title, desc]) => (
            <article className="service" key={num}>
              <span className="service-num">{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
