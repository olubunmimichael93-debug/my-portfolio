import { useState } from "react";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">N</span> 
          <span>SOG <span style={{ color: "var(--accent)" }}>NEXORA</span></span>
        </a>
        <button className="nav-toggle" onClick={() => setOpen(!open)}>&#9776;</button>
        <nav className={"nav-links" + (open ? " open" : "")}>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#process" onClick={() => setOpen(false)}>Process</a>
          <a href="#why" onClick={() => setOpen(false)}>Why Us</a>
          <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>Start a Project</a>
        </nav>
      </div>
    </header>
  );
}
