export default function About() {
  const education = [
    {
      degree: "Bachelor of Engineering – Computer Science & Engineering",
      institution: "Sahyadri College of Engineering & Management, VTU",
      year: "Graduation: 2026",
      score: "90.9%",
    },
    {
      degree: "Pre-University Course (PUC) – Science",
      institution: "Vittal Pre-University College",
      year: "Completed: 2022",
      score: "93.3%",
    },
    {
      degree: "Secondary School (SSLC)",
      institution: "Vittal High School",
      year: "Completed: 2020",
      score: "93.9%",
    },
  ];

  const achievements = [
    { icon: "🏆", text: "ProjectExpo 2024 — 1st place for MilletConnect project poster presentation" },
    { icon: "🥈", text: "MERNificent Champion — 2nd place, Think Outside the Stack Hackathon 2024 (Canteen Management System)" },
    { icon: "📜", text: "TCE Certified — MERN Stack Completion & Full Stack Completion" },
    { icon: "🤖", text: "IBM SkillsBuild — From Learner to Builder: Become an AI Agent Architect" },
  ];

  const SectionHeader = ({ icon, title }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
      <span style={{
        width: "32px", height: "32px", borderRadius: "8px",
        backgroundColor: "rgba(0,188,212,0.15)",
        border: "1px solid rgba(0,188,212,0.3)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "0.85rem", flexShrink: 0
      }}>
        {icon}
      </span>
      <h2 style={{ color: "#ffffff", fontSize: "1.1rem", fontWeight: 700, margin: 0 }}>
        {title}
      </h2>
      <div style={{ flex: 1, height: "1px", backgroundColor: "rgba(255,255,255,0.08)" }} />
    </div>
  );

  return (
    <section style={{ minHeight: "100vh", backgroundColor: "#111111", paddingTop: "64px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2.5rem 1.5rem" }}>

        {/* PAGE HEADER */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ color: "#ffffff", fontSize: "2.4rem", fontWeight: 800, margin: 0 }}>
            About Me
          </h1>
          <div style={{ width: "50px", height: "3px", backgroundColor: "#00bcd4", margin: "0.6rem auto 0", borderRadius: "2px" }} />
        </div>

        {/* BIO */}
        <div style={{
          backgroundColor: "#1a1a1a",
          border: "1px solid rgba(0,188,212,0.15)",
          borderRadius: "14px",
          padding: "1.25rem 1.5rem",
          marginBottom: "2rem"
        }}>
          <p style={{ color: "#bbbbbb", fontSize: "1rem", lineHeight: 1.8, margin: 0 }}>
           I am a Software Developer with hands-on experience in full-stack web development, skilled in the MERN stack, IoT, and Machine Learning, with experience building real-world projects. I focus on designing and developing scalable web applications using React, Node.js, MySQL, and MongoDB, and I am passionate about writing clean code, solving real-world problems, and building impactful digital solutions.
          </p>
        </div>

        {/* INTERNSHIP */}
        <div style={{ marginBottom: "2rem" }}>
          <SectionHeader icon="💼" title="Experience" />
          <div
            style={{
              backgroundColor: "#1a1a1a",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "14px",
              padding: "1.25rem 1.5rem",
              display: "flex", justifyContent: "space-between", alignItems: "flex-start",
              gap: "1rem", transition: "all 0.2s"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(0,188,212,0.35)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,188,212,0.1)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{ flex: 1 }}>
              <h4 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 700, margin: 0 }}>
                Software Developer Intern
              </h4>
              <p style={{ color: "#00bcd4", fontSize: "0.875rem", margin: "0.25rem 0 0", fontWeight: 600 }}>
                Ukshati Technologies · Hybrid
              </p>
              <p style={{ color: "#888888", fontSize: "0.95rem", margin: "0.5rem 0 0", lineHeight: 1.6 }}>
                Developing ERP systems using Next.js, MySQL, and Docker. Implementing new features, optimizing backend performance, and collaborating on full-stack development tasks.
              </p>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem", flexWrap: "wrap" }}>
                {["Next.js", "MySQL", "Docker"].map(t => (
                  <span key={t} style={{
                    padding: "0.2rem 0.65rem", borderRadius: "999px",
                    backgroundColor: "rgba(0,188,212,0.08)",
                    border: "1px solid rgba(0,188,212,0.25)",
                    color: "#cccccc", fontSize: "0.72rem", fontWeight: 500
                  }}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{ flexShrink: 0, textAlign: "right" }}>
              <span style={{
                padding: "0.3rem 0.85rem", borderRadius: "999px",
                backgroundColor: "rgba(0,188,212,0.1)",
                border: "1px solid rgba(0,188,212,0.25)",
                color: "#00bcd4", fontSize: "0.75rem", fontWeight: 600,
                whiteSpace: "nowrap"
              }}>
                📅 Jan 2026 – Present
              </span>
              <div style={{ marginTop: "0.5rem" }}>
                <span style={{
                  padding: "0.2rem 0.65rem", borderRadius: "999px",
                  backgroundColor: "rgba(34,197,94,0.1)",
                  border: "1px solid rgba(34,197,94,0.25)",
                  color: "#4ade80", fontSize: "0.72rem", fontWeight: 600
                }}>
                  🟢 Ongoing
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* EDUCATION */}
        <div style={{ marginBottom: "2rem" }}>
          <SectionHeader icon="🎓" title="Education" />
          <div style={{ position: "relative", paddingLeft: "2rem" }}>
            <div style={{
              position: "absolute", left: "7px", top: "10px", width: "2px",
              height: "calc(100% - 20px)",
              background: "linear-gradient(to bottom, #00bcd4, rgba(0,188,212,0.05))",
              borderRadius: "2px"
            }} />
            {education.map((edu, i) => (
              <div key={i} style={{ position: "relative", marginBottom: i < education.length - 1 ? "1rem" : 0 }}>
                <div style={{
                  position: "absolute", left: "-1.85rem", top: "1.3rem",
                  width: "13px", height: "13px", borderRadius: "50%",
                  backgroundColor: "#00bcd4", border: "2px solid #111111",
                  boxShadow: "0 0 8px rgba(0,188,212,0.6)"
                }} />
                <div
                  style={{
                    backgroundColor: "#1a1a1a", border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "12px", padding: "1rem 1.25rem",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    gap: "1rem", transition: "all 0.2s"
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(0,188,212,0.35)";
                    e.currentTarget.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <h4 style={{ color: "#ffffff", fontSize: "0.95rem", fontWeight: 700, margin: 0, lineHeight: 1.4 }}>
                      {edu.degree}
                    </h4>
                    <p style={{ color: "#888888", fontSize: "0.82rem", margin: "0.3rem 0 0" }}>{edu.institution}</p>
                    <span style={{
                      display: "inline-block", marginTop: "0.5rem",
                      padding: "0.2rem 0.7rem", borderRadius: "999px",
                      backgroundColor: "rgba(0,188,212,0.1)",
                      border: "1px solid rgba(0,188,212,0.25)",
                      color: "#00bcd4", fontSize: "0.72rem", fontWeight: 600
                    }}>📅 {edu.year}</span>
                  </div>
                  <div style={{
                    flexShrink: 0, textAlign: "center",
                    backgroundColor: "rgba(34,197,94,0.08)",
                    border: "1px solid rgba(34,197,94,0.25)",
                    borderRadius: "10px", padding: "0.6rem 1rem", minWidth: "75px"
                  }}>
                    <div style={{ color: "#4ade80", fontSize: "1.5rem", fontWeight: 800, lineHeight: 1 }}>{edu.score}</div>
                    <div style={{ color: "#4ade80", fontSize: "0.68rem", fontWeight: 500, marginTop: "0.2rem", opacity: 0.8 }}>Score</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div>
          <SectionHeader icon="🏅" title="Achievements & Certifications" />
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {achievements.map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: "0.85rem",
                backgroundColor: "#1a1a1a",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "10px", padding: "0.9rem 1.1rem",
                transition: "all 0.2s"
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = "rgba(0,188,212,0.3)";
                  e.currentTarget.style.backgroundColor = "rgba(0,188,212,0.05)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.backgroundColor = "#1a1a1a";
                }}
              >
                <span style={{ fontSize: "1.1rem", flexShrink: 0, marginTop: "1px" }}>{item.icon}</span>
                <p style={{ color: "#cccccc", fontSize: "0.875rem", margin: 0, lineHeight: 1.6 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}