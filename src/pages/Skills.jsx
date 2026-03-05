const skills = {
  "Programming Languages": {
    icon: "< />",
    items: [
      { name: "C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
      { name: "C++", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    ],
  },
  "Libraries & Frameworks": {
    icon: "⚙",
    items: [
      { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    ],
  },
  "Databases": {
    icon: "🗄",
    items: [
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    ],
  },
  "Tools & Platforms": {
    icon: "🛠",
    items: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Postman", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
    ],
  },
};

const softSkills = [
  { icon: "🧠", label: "Analytical Thinking" },
  { icon: "🤝", label: "Team Collaboration" },
  { icon: "⏰", label: "Time Management" },
  { icon: "🔄", label: "Adaptability" },
];

export default function Skills() {
  return (
    <section style={{ minHeight: "100vh", backgroundColor: "#111111", paddingTop: "64px", boxSizing: "border-box" }}>
      <div style={{ maxWidth: "960px", margin: "0 auto", padding: "2.5rem 1.5rem", width: "100%" }}>

        {/* PAGE HEADER */}
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <h1 style={{ color: "#ffffff", fontSize: "2rem", fontWeight: 800, margin: 0 }}>
            My Skills
          </h1>
          <div style={{ width: "50px", height: "3px", backgroundColor: "#00bcd4", margin: "0.5rem auto 0", borderRadius: "2px" }} />
        </div>

        {/* SKILL CATEGORIES */}
        {Object.entries(skills).map(([category, { icon, items }]) => (
          <div key={category} style={{ marginBottom: "1.5rem" }}>

            {/* Category Header */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.85rem" }}>
              <span style={{
                width: "30px", height: "30px", borderRadius: "7px",
                backgroundColor: "rgba(0,188,212,0.15)",
                border: "1px solid rgba(0,188,212,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#00bcd4", fontSize: "0.8rem", fontWeight: 700, flexShrink: 0
              }}>
                {icon}
              </span>
              <h2 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, margin: 0 }}>
                {category}
              </h2>
              <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(255,255,255,0.08)" }} />
            </div>

            {/* Skill Cards */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              {items.map(({ name, logo }) => (
                <div
                  key={name}
                  style={{
                    width: "85px", height: "85px",
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    gap: "0.4rem",
                    borderRadius: "10px",
                    backgroundColor: "#1a1a1a",
                    border: "1px solid rgba(255,255,255,0.07)",
                    cursor: "default",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "#00bcd4";
                    e.currentTarget.style.backgroundColor = "rgba(0,188,212,0.08)";
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,188,212,0.2)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                    e.currentTarget.style.backgroundColor = "#1a1a1a";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <img
                    src={logo}
                    alt={name}
                    style={{ width: "32px", height: "32px", objectFit: "contain", filter: (name === "Express.js" || name === "GitHub") ? "invert(1)" : "none" }}
                  />
                  <span style={{ color: "#cccccc", fontSize: "0.65rem", fontWeight: 600, textAlign: "center", lineHeight: 1.2, maxWidth: "75px" }}>
                    {name}
                  </span>
                </div>
              ))}
            </div>

          </div>
        ))}
        {/* SOFT SKILLS */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.85rem" }}>
            <span style={{
              width: "30px", height: "30px", borderRadius: "7px",
              backgroundColor: "rgba(0,188,212,0.15)",
              border: "1px solid rgba(0,188,212,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.8rem", flexShrink: 0
            }}>💡</span>
            <h2 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, margin: 0 }}>Soft Skills</h2>
            <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(255,255,255,0.08)" }} />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            {softSkills.map(({ icon, label }) => (
              <div key={label} style={{
                display: "flex", alignItems: "center", gap: "0.5rem",
                padding: "0.55rem 1.1rem",
                borderRadius: "10px",
                backgroundColor: "#1a1a1a",
                border: "1px solid rgba(255,255,255,0.07)",
                transition: "all 0.2s", cursor: "default"
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "#00bcd4";
                  e.currentTarget.style.backgroundColor = "rgba(0,188,212,0.08)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,188,212,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.backgroundColor = "#1a1a1a";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <span style={{ fontSize: "1rem" }}>{icon}</span>
                <span style={{ color: "#cccccc", fontSize: "0.82rem", fontWeight: 600 }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}