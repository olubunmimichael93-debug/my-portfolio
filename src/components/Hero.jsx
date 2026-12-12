export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <h1 style={{ 
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)", 
          color: "var(--accent)",
          marginBottom: "16px",
        }}>
          SOG NEXORA TECHNOLOGIES LIMITED
        </h1>
        
        <h2 style={{ 
          fontSize: "clamp(2rem, 4vw, 3.5rem)", 
          maxWidth: "900px",
        }}>
          Technology. Creativity. <br />
          Digital Growth.
        </h2>
        
        <p className="lead" style={{ margin: "0 auto", fontSize: "1.25rem" }}>
          We build digital experiences, software solutions and creative strategies that help businesses establish their presence, reach audiences and grow.
        </p>
        
        <div className="hero-actions">
          <a href="#services" className="btn btn-primary">Explore Our Services</a>
          <a href="#contact" className="btn btn-ghost">Start a Project</a>
        </div>
      </div>
    </section>
  );
}
