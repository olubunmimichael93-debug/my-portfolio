function Logo() {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="currentColor" />
        <path d="M10 23V9h2.6l6.8 9.4V9H22v14h-2.6L12.6 13.6V23H10z" className="logo-glyph" />
      </svg>
      <span className="logo-text">
        SOG <strong>Nexora</strong>
      </span>
    </span>
  )
}

export default Logo
