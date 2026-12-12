export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <a href="#top" className="brand"><span className="brand-mark">N</span> SOG Nexora</a>
        <div className="footer-links">
          <a href="#about">About</a><a href="#services">Services</a><a href="#process">Process</a><a href="#contact">Contact</a>
        </div>
        <p>&copy; {new Date().getFullYear()} SOG Nexora Technologies Limited. All rights reserved.</p>
      </div>
    </footer>
  );
}
