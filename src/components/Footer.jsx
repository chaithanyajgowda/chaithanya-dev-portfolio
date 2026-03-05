export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "Home",     id: "home" },
    { label: "About",    id: "about" },
    { label: "Skills",   id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Contact",  id: "contact" },
  ];

  return (
    <footer style={{
      backgroundColor: "#0d0d0d",
      borderTop: "1px solid rgba(0,188,212,0.15)",
      padding: "2.5rem 1.5rem 1.5rem",
    }}>
      <div style={{ maxWidth: "1152px", margin: "0 auto" }}>

        {/* TOP ROW */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          flexWrap: "wrap", gap: "2rem", marginBottom: "2rem"
        }}>

          {/* BRAND */}
          <div>
            <div style={{ fontWeight: 700, fontSize: "1.3rem", color: "#ffffff", marginBottom: "0.5rem" }}>
              <span style={{ color: "#00bcd4" }}>Chaithanya</span>
            </div>
            <p style={{ color: "#666666", fontSize: "0.85rem", margin: 0, maxWidth: "260px", lineHeight: 1.6 }}>
              Software Developer passionate about building clean, scalable web applications.
            </p>
          </div>

          {/* NAV LINKS */}
          <div>
            <p style={{ color: "#ffffff", fontSize: "0.85rem", fontWeight: 600, margin: "0 0 0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Quick Links
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
              {navLinks.map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    color: "#666666", fontSize: "0.85rem", textAlign: "left",
                    padding: 0, transition: "color 0.2s"
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = "#00bcd4"}
                  onMouseLeave={e => e.currentTarget.style.color = "#666666"}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* SOCIAL */}
          <div>
            <p style={{ color: "#ffffff", fontSize: "0.85rem", fontWeight: 600, margin: "0 0 0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Connect
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>

              <a href="https://www.linkedin.com/in/chaithanya-17615126a/" target="_blank" rel="noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#666666", textDecoration: "none", fontSize: "0.85rem", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#0a66c2"}
                onMouseLeave={e => e.currentTarget.style.color = "#666666"}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn
              </a>

              <a href="https://github.com/chaithanyajgowda" target="_blank" rel="noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#666666", textDecoration: "none", fontSize: "0.85rem", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#ffffff"}
                onMouseLeave={e => e.currentTarget.style.color = "#666666"}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>

              <a href="mailto:chaithanyaj74@gmail.com"
                style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#666666", textDecoration: "none", fontSize: "0.85rem", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#00bcd4"}
                onMouseLeave={e => e.currentTarget.style.color = "#666666"}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                chaithanyaj74@gmail.com
              </a>

            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.06)", marginBottom: "1.25rem" }} />

        {/* BOTTOM ROW */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <p style={{ color: "#444444", fontSize: "0.8rem", margin: 0 }}>
            © {currentYear} Chaithanya. All rights reserved.
          </p>
          <p style={{ color: "#444444", fontSize: "0.8rem", margin: 0 }}>
            Designed & Built by <span style={{ color: "#00bcd4" }}>Chaithanya</span>
          </p>
        </div>

      </div>
    </footer>
  );
}