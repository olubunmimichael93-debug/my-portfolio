export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <h1 style={{ 
          fontWeight: "900", 
          fontSize: "clamp(2.5rem, 6vw, 5rem)", 
          color: "var(--accent)", /* The Orange/Copper color */
          marginBottom: "16px",
          textTransform: "uppercase",
          letterSpacing: "-0.02em",
          lineHeight: "1.1"
        }}>
          SOG NEXORA TECHNOLOGIES LIMITED
        </h1>
        
        <h2 style={{ 
          fontWeight: "800", 
          fontSize: "clamp(2rem, 4vw, 3.5rem)", 
          marginBottom: "32px",
          maxWidth: "900px",
          margin: "0 auto 32px auto",
          lineHeight: "1.2",
          color: "var(--text)"
        }}>
          Technology. Creativity. <br />
          Digital Growth.
        </h2>
        
        <p className="lead" style={{ margin: "0 auto 48px auto", fontSize: "1.25rem", fontWeight: "500" }}>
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
