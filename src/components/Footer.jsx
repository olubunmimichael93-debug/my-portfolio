export default function Footer() {
  return (
    <footer>
      {/* MASSIVE BRAND STAMP */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        paddingTop: "80px",
        paddingBottom: "20px",
        width: "100%",
        overflow: "hidden",
        background: "var(--bg)"
      }}>
        <h1 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "clamp(3.5rem, 13vw, 15rem)", // Perfect scale
          fontWeight: "900",
          color: "var(--text)", 
          lineHeight: "0.75", 
          letterSpacing: "-0.05em", 
          textTransform: "uppercase",
          margin: "0",
          padding: "0",
          whiteSpace: "nowrap",
          userSelect: "none"
        }}>
          SOG NEXORA
        </h1>
      </div>

      {/* REGULAR FOOTER CONTENT */}
      <div style={{ background: "var(--surface-2)", padding: "48px 0", borderTop: "1px solid var(--border)" }}>
        <div className="container footer-inner">
          <a href="#top" className="brand" style={{ fontSize: "1.2rem", fontWeight: "900", display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="brand-mark" style={{ width: "32px", height: "32px", fontSize: "1.1rem" }}>N</span> 
            SOG NEXORA
          </a>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </div>
          <p>
            &copy; {new Date().getFullYear()} SOG Nexora Technologies Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
