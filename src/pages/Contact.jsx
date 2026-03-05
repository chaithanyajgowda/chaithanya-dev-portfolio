export default function Contact() {
  const contacts = [
    { icon: "📧", title: "Email", value: "chaithanyaj74@gmail.com", link: "mailto:chaithanyaj74@gmail.com" },
    { icon: "🔗", title: "LinkedIn", value: "View Profile", link: "https://www.linkedin.com/in/chaithanya-17615126a/" },
    { icon: "💻", title: "GitHub", value: "View Repositories", link: "https://github.com/chaithanyajgowda" },
  ];

  return (
    <section style={{ minHeight: "100vh", backgroundColor: "#111111", paddingTop: "64px" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* PAGE HEADER */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1 style={{ color: "#ffffff", fontSize: "2.4rem", fontWeight: 800, margin: 0 }}>
            Get In Touch
          </h1>
          <div style={{ width: "60px", height: "3px", backgroundColor: "#00bcd4", margin: "0.6rem auto 0", borderRadius: "2px" }} />
          <p style={{ color: "#aaaaaa", marginTop: "0.75rem", fontSize: "0.9rem", margin: "0.75rem 0 0" }}>
            Feel free to reach out for opportunities or collaborations.
          </p>
        </div>

        {/* CONTACT FORM — on top */}
        <div style={{
          backgroundColor: "#1a1a1a",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "16px",
          padding: "2rem",
          marginBottom: "2.5rem"
        }}>
          <h3 style={{ color: "#ffffff", fontSize: "1.2rem", fontWeight: 700, marginTop: 0, marginBottom: "1.5rem", textAlign: "center" }}>
            Send a Message
          </h3>

          <form action="https://formspree.io/f/mdalngog" method="POST">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                style={{
                  width: "100%", padding: "0.7rem 1rem",
                  backgroundColor: "#111111", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px", color: "#ffffff", fontSize: "0.9rem",
                  outline: "none", boxSizing: "border-box"
                }}
                onFocus={e => e.target.style.borderColor = "#00bcd4"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                style={{
                  width: "100%", padding: "0.7rem 1rem",
                  backgroundColor: "#111111", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px", color: "#ffffff", fontSize: "0.9rem",
                  outline: "none", boxSizing: "border-box"
                }}
                onFocus={e => e.target.style.borderColor = "#00bcd4"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
            </div>

            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
              style={{
                width: "100%", padding: "0.7rem 1rem",
                backgroundColor: "#111111", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px", color: "#ffffff", fontSize: "0.9rem",
                outline: "none", resize: "vertical", boxSizing: "border-box",
                marginBottom: "1rem", fontFamily: "inherit"
              }}
              onFocus={e => e.target.style.borderColor = "#00bcd4"}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
            />

            <input type="hidden" name="_subject" value="New Portfolio Contact Message" />

            <div style={{ textAlign: "center" }}>
            <button
              type="submit"
              style={{
                padding: "0.7rem 2rem",
                backgroundColor: "#00bcd4", color: "#ffffff",
                border: "none", borderRadius: "8px",
                fontSize: "0.95rem", fontWeight: 600, cursor: "pointer",
                boxShadow: "0 4px 20px rgba(0,188,212,0.35)", transition: "all 0.2s"
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = "#0097a7"}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = "#00bcd4"}
            >
              Send Message
            </button>
            </div>
          </form>
        </div>

        {/* CONTACT INFO CARDS — below form */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem"
        }}>
          {contacts.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target={item.link.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              style={{
                backgroundColor: "#1a1a1a", border: "1px solid rgba(0,188,212,0.2)",
                borderRadius: "12px", padding: "1.25rem 1rem",
                textAlign: "center", textDecoration: "none",
                transition: "all 0.2s", display: "block"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "#00bcd4";
                e.currentTarget.style.backgroundColor = "rgba(0,188,212,0.08)";
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,188,212,0.15)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(0,188,212,0.2)";
                e.currentTarget.style.backgroundColor = "#1a1a1a";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ fontSize: "1.6rem", marginBottom: "0.5rem" }}>{item.icon}</div>
              <div style={{ color: "#00bcd4", fontWeight: 700, fontSize: "0.85rem", marginBottom: "0.25rem" }}>
                {item.title}
              </div>
              <div style={{ color: "#aaaaaa", fontSize: "0.8rem", wordBreak: "break-all" }}>
                {item.value}
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}