import { Link } from "react-router-dom";
import profile from "../assets/Chaithanya_image.jpg";

const css = `
.home-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center; }
.home-image-wrap { display: flex; justify-content: flex-end; }
.home-image { width: 320px; height: 320px; border-radius: 50%; overflow: hidden; border: 4px solid rgba(0,188,212,0.5); box-shadow: 0 0 40px rgba(0,188,212,0.25); }
.home-image img { width: 100%; height: 100%; object-fit: cover; }
.home-title { font-size: 3.5rem; }
.social-row { display: flex; gap: 1rem; flex-wrap: wrap; }
@media (max-width: 768px) {
  .home-grid { grid-template-columns: 1fr; gap: 2rem; text-align: center; }
  .home-image-wrap { justify-content: center; order: -1; }
  .home-image { width: 220px; height: 220px; }
  .home-title { font-size: 2.5rem; }
  .social-row { justify-content: center; }
  .btn-row { justify-content: center; }
}
`;

export default function Home() {
  return (
    <>
      <style>{css}</style>
      <section style={{
        minHeight: "100vh", backgroundColor: "#111111",
        display: "flex", alignItems: "center",
        paddingTop: "64px", boxSizing: "border-box"
      }}>
        <div style={{ maxWidth: "1152px", margin: "0 auto", padding: "2rem 1.5rem", width: "100%" }}>
          <div className="home-grid">

            {/* LEFT */}
            <div>
              <p style={{ color: "#cccccc", fontSize: "1.1rem", fontWeight: 600, margin: 0 }}>Hi,   Myself</p>
              <h1 className="home-title" style={{ color: "#ffffff", fontWeight: 800, marginTop: "0.5rem", marginBottom: 0, lineHeight: 1.2 }}>
                Chaithanya
              </h1>
              <h2 style={{ color: "#00bcd4", fontSize: "1.3rem", fontWeight: 600, marginTop: "0.5rem", marginBottom: 0 }}>
                And I'm a Software Developer
              </h2>
              <p style={{ color: "#aaaaaa", marginTop: "1rem", marginBottom: 0, lineHeight: 1.7, fontSize: "1rem" }}>
                I am a Software Developer with hands-on experience in full-stack web development, skilled in the MERN stack, IoT, and Machine Learning. I focus on building scalable web applications using React, Node.js, MySQL, and MongoDB, and enjoy writing clean code and solving real-world problems.
              </p>

              {/* BUTTONS */}
              <div className="btn-row" style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link to="/projects" style={{
                  padding: "0.7rem 1.5rem", borderRadius: "10px",
                  backgroundColor: "#00bcd4", color: "#ffffff", fontWeight: 600,
                  textDecoration: "none", boxShadow: "0 4px 20px rgba(0,188,212,0.4)"
                }}>View My Work</Link>
                <a href="/projects/Resume_Chaithanya_Final.pdf" download="Resume_Chaithanya_Final.pdf" style={{
                  padding: "0.7rem 1.5rem", borderRadius: "10px",
                  border: "1px solid #555555", color: "#ffffff", fontWeight: 600, textDecoration: "none"
                }}>Download CV</a>
              </div>

              {/* SOCIAL */}
              <div className="social-row" style={{ marginTop: "1.25rem" }}>
                <a href="https://www.linkedin.com/in/chaithanya-17615126a/" target="_blank" rel="noreferrer" style={{
                  display: "flex", alignItems: "center", gap: "0.45rem", padding: "0.45rem 0.9rem",
                  borderRadius: "8px", backgroundColor: "rgba(10,102,194,0.15)",
                  border: "1px solid rgba(10,102,194,0.4)", color: "#5badf5",
                  fontWeight: 600, fontSize: "0.82rem", textDecoration: "none"
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#0a66c2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </a>
                <a href="https://github.com/chaithanyajgowda" target="_blank" rel="noreferrer" style={{
                  display: "flex", alignItems: "center", gap: "0.45rem", padding: "0.45rem 0.9rem",
                  borderRadius: "8px", backgroundColor: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.2)", color: "#cccccc",
                  fontWeight: 600, fontSize: "0.82rem", textDecoration: "none"
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                  GitHub
                </a>
                <a href="mailto:chaithanyaj74@gmail.com" style={{
                  display: "flex", alignItems: "center", gap: "0.45rem", padding: "0.45rem 0.9rem",
                  borderRadius: "8px", backgroundColor: "rgba(0,188,212,0.1)",
                  border: "1px solid rgba(0,188,212,0.3)", color: "#00bcd4",
                  fontWeight: 600, fontSize: "0.82rem", textDecoration: "none"
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00bcd4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  Email
                </a>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="home-image-wrap">
              <div className="home-image">
                <img src={profile} alt="Chaithanya" />
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}