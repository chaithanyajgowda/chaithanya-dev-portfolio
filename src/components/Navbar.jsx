import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 9999,
      backgroundColor: "#111111",
      borderBottom: "1px solid rgba(0,188,212,0.2)",
      height: "64px"
    }}>
      <div style={{
        maxWidth: "1152px",
        margin: "0 auto",
        padding: "0 1.5rem",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>

        {/* LOGO */}
        <Link to="/" style={{ textDecoration: "none", fontWeight: 700, fontSize: "1.5rem", color: "#ffffff" }}>
          <span style={{ color: "#00bcd4" }}>Portfolio</span>
        </Link>

        {/* NAV LINKS */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          {[
            { label: "Home", to: "/" },
            { label: "About", to: "/about" },
            { label: "Skills", to: "/skills" },
            { label: "Projects", to: "/projects" },
          ].map(({ label, to }) => (
            <NavLink
              key={label}
              to={to}
              style={({ isActive }) => ({
                textDecoration: "none",
                fontSize: "1.1rem",
                fontWeight: 600,
                color: isActive ? "#00bcd4" : "#cccccc",
              })}
            >
              {label}
            </NavLink>
          ))}

          {/* LET'S TALK BUTTON */}
          <Link
            to="/contact"
            style={{
              marginLeft: "0.5rem",
              padding: "0.5rem 1.25rem",
              borderRadius: "10px",
              backgroundColor: "#00bcd4",
              color: "#ffffff",
              fontSize: "0.9rem",
              fontWeight: 600,
              textDecoration: "none",
              boxShadow: "0 4px 15px rgba(0,188,212,0.35)"
            }}
          >
            Let's Talk
          </Link>
        </div>

      </div>
    </nav>
  );
}