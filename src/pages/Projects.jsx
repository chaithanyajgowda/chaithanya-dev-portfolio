import { useState } from "react";

const projects = [
  {
    title: "Advanced Smart Accident Detection System",
    desc: "AI & IoT based accident detection system using accelerometer, GPS and GSM modules. Detects vehicle impact, triggers emergency alerts, shares live location, and notifies nearby users for faster medical assistance.",
    tech: ["IoT", "ML", "Python", "Mobile App"],
    image: "/projects/accident.jpg",
    github: null,
  },
  {
    title: "Millet Connect",
    desc: "Full stack platform for millet awareness, nutrition tracking and healthy lifestyle management with responsive UI and authentication.",
    tech: ["React.js", "Node.js", "Express.js", "Python", "ML", "MySQL", "Tailwind CSS"],
    image: "/projects/millet.jpg",
    github: "https://github.com/chaithanyajgowda/MilletConnect",
  },
  {
    title: "Heavens Food – Canteen Management",
    desc: "MERN stack food ordering platform with menu browsing, cart, admin panel, stock management and responsive design.",
    tech: ["React.js", "Node.js", "Express.js", "Bootstrap", "MongoDB"],
    image: "/projects/canteen.png",
    github: "https://github.com/chaithanyajgowda/canteen_management_system",
  },
  {
    title: "StoryVerse – Blogging Platform",
    desc: "A role-based blogging platform with author & reader dashboards, analytics, category management, likes and comments system.",
    tech: ["React.js", "Node.js", "Express.js", "MySQL"],
    image: "/projects/blog.jpg",
    github: "https://github.com/Apeksha-L-Naik/Blogging_Platform",
  },
];

const MAX_VISIBLE_TAGS = 3;

function ProjectCard({ p }) {
  const [expanded, setExpanded] = useState(false);
  const visibleTags = expanded ? p.tech : p.tech.slice(0, MAX_VISIBLE_TAGS);
  const extraCount = p.tech.length - MAX_VISIBLE_TAGS;

  return (
    <div
      style={{
        backgroundColor: "#1a1a1a",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "16px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.25s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = "rgba(0,188,212,0.35)";
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,188,212,0.12)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* IMAGE */}
      <div style={{ height: "180px", overflow: "hidden", backgroundColor: "#222" }}>
        <img
          src={p.image}
          alt={p.title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={e => {
            e.target.style.display = "none";
            e.target.parentNode.style.background = "linear-gradient(135deg, #1a2a2a, #0d1f1f)";
          }}
        />
      </div>

      {/* CARD BODY */}
      <div style={{ padding: "1.25rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.7rem" }}>

        {/* Title */}
        <h3 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, margin: 0, lineHeight: 1.4 }}>
          {p.title}
        </h3>

        {/* Description */}
        <p style={{ color: "#aaaaaa", fontSize: "0.83rem", lineHeight: 1.6, margin: 0 }}>
          {p.desc}
        </p>

        {/* Tech Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          {visibleTags.map((t) => (
            <span key={t} style={{
              padding: "0.2rem 0.65rem",
              borderRadius: "999px",
              backgroundColor: "rgba(0,188,212,0.08)",
              border: "1px solid rgba(0,188,212,0.25)",
              color: "#cccccc",
              fontSize: "0.75rem",
              fontWeight: 500
            }}>
              {t}
            </span>
          ))}
          {!expanded && extraCount > 0 && (
            <span
              onClick={() => setExpanded(true)}
              style={{
                padding: "0.2rem 0.65rem",
                borderRadius: "999px",
                backgroundColor: "rgba(0,188,212,0.12)",
                border: "1px solid #00bcd4",
                color: "#00bcd4",
                fontSize: "0.75rem",
                fontWeight: 600,
                cursor: "pointer",
                userSelect: "none"
              }}
            >
              +{extraCount} more
            </span>
          )}
          {expanded && (
            <span
              onClick={() => setExpanded(false)}
              style={{
                padding: "0.2rem 0.65rem",
                borderRadius: "999px",
                backgroundColor: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#888888",
                fontSize: "0.75rem",
                fontWeight: 600,
                cursor: "pointer",
                userSelect: "none"
              }}
            >
              show less
            </span>
          )}
        </div>

        {/* BUTTONS */}
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "auto", paddingTop: "0.25rem" }}>
          {p.github ? (
            <>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1, padding: "0.6rem",
                  backgroundColor: "#00bcd4",
                  color: "#ffffff",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontSize: "0.85rem", fontWeight: 600,
                  textAlign: "center",
                  boxShadow: "0 4px 15px rgba(0,188,212,0.3)",
                  transition: "background 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = "#0097a7"}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = "#00bcd4"}
              >
                ↗ View Project
              </a>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "38px", height: "38px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  backgroundColor: "transparent",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "8px",
                  textDecoration: "none",
                  transition: "all 0.2s",
                  flexShrink: 0
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#00bcd4";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                }}
                title="GitHub"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#aaaaaa">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </>
          ) : (
            <span style={{
              flex: 1, padding: "0.6rem",
              backgroundColor: "rgba(0,188,212,0.06)",
              border: "1px solid rgba(0,188,212,0.2)",
              color: "#888888",
              borderRadius: "8px",
              fontSize: "0.85rem", fontWeight: 500,
              textAlign: "center"
            }}>
              🔧 IoT / Hardware Project
            </span>
          )}
        </div>

      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section style={{ minHeight: "100vh", backgroundColor: "#111111", paddingTop: "64px" }}>
      <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

        {/* PAGE HEADER */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h1 style={{ color: "#ffffff", fontSize: "2.4rem", fontWeight: 800, margin: 0 }}>
            Projects
          </h1>
          <div style={{ width: "50px", height: "3px", backgroundColor: "#00bcd4", margin: "0.6rem auto 0", borderRadius: "2px" }} />
          <p style={{ color: "#aaaaaa", marginTop: "0.75rem", fontSize: "0.9rem", margin: "0.75rem 0 0" }}>
            A selection of projects showcasing my development and problem-solving skills.
          </p>
        </div>

        {/* PROJECT CARDS GRID */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "1.5rem"
        }}>
          {projects.map((p) => <ProjectCard key={p.title} p={p} />)}
        </div>

      </div>
    </section>
  );
}