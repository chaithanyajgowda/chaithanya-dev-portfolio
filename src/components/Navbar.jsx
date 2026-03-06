import { useState } from "react";
import { useLocation } from "react-router-dom";

const css = `
.nav-links-desktop { display: flex; align-items: center; gap: 1.5rem; }
.hamburger { display: none; background: none; border: none; cursor: pointer; padding: 4px; flex-direction: column; gap: 5px; }
.hamburger span { display: block; width: 24px; height: 2px; background: #cccccc; border-radius: 2px; transition: all 0.3s; }
.mobile-menu { display: none; }
@media (max-width: 768px) {
  .nav-links-desktop { display: none; }
  .hamburger { display: flex; }
  .mobile-menu {
    display: block; position: fixed; top: 64px; left: 0; right: 0;
    background: #111111; border-bottom: 1px solid rgba(0,188,212,0.2);
    padding: 1rem 1.5rem; z-index: 9998;
  }
  .mobile-menu a, .mobile-menu button {
    display: block; width: 100%; text-align: left;
    padding: 0.75rem 0; border-bottom: 1px solid rgba(255,255,255,0.05);
    color: #cccccc; font-size: 1rem; font-weight: 500;
    background: none; border-left: none; border-right: none; border-top: none;
    cursor: pointer; text-decoration: none;
  }
  .mobile-menu .talk-btn {
    margin-top: 0.75rem; display: inline-block; width: auto;
    padding: 0.6rem 1.25rem; border-radius: 10px;
    background: #00bcd4; color: #fff; font-weight: 600;
    border: none; text-align: center;
  }
}
`;

const navLinks = [
  { label: "Home",     id: "home" },
  { label: "About",    id: "about" },
  { label: "Skills",   id: "skills" },
  { label: "Projects", id: "projects" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    window.history.pushState(null, "", id === "home" ? "/" : `/${id}`);
    setMenuOpen(false);
  };

  return (
    <>
      <style>{css}</style>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999,
        backgroundColor: "#111111", borderBottom: "1px solid rgba(0,188,212,0.2)", height: "64px"
      }}>
        <div style={{
          maxWidth: "1152px", margin: "0 auto", padding: "0 1.5rem",
          height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          {/* LOGO */}
          <button onClick={() => scrollTo("home")} style={{
            background: "none", border: "none", cursor: "pointer",
            fontWeight: 700, fontSize: "1.5rem", color: "#ffffff", padding: 0
          }}>
            <span style={{ color: "#00bcd4" }}>Portfolio</span>
          </button>

          {/* DESKTOP NAV */}
          <div className="nav-links-desktop">
            {navLinks.map(({ label, id }) => (
              <button key={id} onClick={() => scrollTo(id)} style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: "0.95rem", fontWeight: 500,
                color: location.pathname === (id === "home" ? "/" : `/${id}`) ? "#00bcd4" : "#cccccc",
                padding: 0, transition: "color 0.2s"
              }}
                onMouseEnter={e => e.currentTarget.style.color = "#00bcd4"}
                onMouseLeave={e => e.currentTarget.style.color = "#cccccc"}
              >{label}</button>
            ))}
            <button onClick={() => scrollTo("contact")} style={{
              marginLeft: "0.5rem", padding: "0.5rem 1.25rem", borderRadius: "10px",
              backgroundColor: "#00bcd4", color: "#ffffff", fontSize: "0.9rem",
              fontWeight: 600, border: "none", cursor: "pointer",
              boxShadow: "0 4px 15px rgba(0,188,212,0.35)"
            }}>Let's Talk</button>
          </div>

          {/* HAMBURGER */}
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span style={{ transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(({ label, id }) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
          <button onClick={() => scrollTo("contact")} className="talk-btn">Let's Talk</button>
        </div>
      )}
    </>
  );
}









