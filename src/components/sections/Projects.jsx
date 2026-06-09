import React from "react";

const projects = [
  { id: "01", icon: "🔐", name: "Auth System", description: "Full-stack authentication with JWT, refresh tokens, role-based access control and secure session management.", tags: ["React", "FastAPI", "MySQL", "JWT"], demo: "#", github: "#" },
  { id: "02", icon: "📊", name: "E-Commerce Dashboard", description: "Real-time admin dashboard with sales analytics, inventory management and order tracking.", tags: ["React", "Chart.js", "Node.js", "REST API"], demo: "#", github: "#" },
  { id: "03", icon: "💬", name: "Real-Time Chat App", description: "WebSocket-based messaging with rooms, typing indicators and read receipts built for scale.", tags: ["React", "Socket.io", "Express", "MongoDB"], demo: "#", github: "#" },
  { id: "04", icon: "🌤", name: "Weather App", description: "Location-aware weather forecasting with 7-day outlook, animated icons and geolocation API.", tags: ["React", "OpenWeather API", "CSS Animations"], demo: "#", github: "#" },
];

export default function Projects() {
  return (
    <section id="projects" style={{ background: "var(--bg)" }}>
      <div className="section-label">02 — Projects</div>
      <h2 className="section-heading reveal"><span>What I've Built</span></h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}>
        {projects.map((p) => (
          <div key={p.id} className="reveal"
            style={{ background: "var(--glass)", backdropFilter: "blur(20px)", border: "1px solid var(--glass-border)", borderRadius: "20px", padding: "2rem", position: "relative", overflow: "hidden", transition: "transform 0.3s, border-color 0.3s, background 0.3s" }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = "rgba(0,245,200,0.25)"; e.currentTarget.style.background = "rgba(255,255,255,0.07)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; e.currentTarget.style.background = "var(--glass)"; }}>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
              <div style={{ width: "44px", height: "44px", background: "linear-gradient(135deg, rgba(0,245,200,0.15), rgba(99,102,241,0.15))", border: "1px solid rgba(0,245,200,0.2)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}>{p.icon}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--muted)", letterSpacing: "2px" }}>{p.id} —</div>
            </div>

            <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "0.6rem", letterSpacing: "-0.5px" }}>{p.name}</h3>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "1.5rem" }}>{p.description}</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
              {p.tags.map((tag) => (
                <span key={tag} style={{ fontFamily: "var(--mono)", fontSize: "0.62rem", padding: "0.3rem 0.8rem", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", color: "#a5b4fc", borderRadius: "100px", letterSpacing: "1px" }}>{tag}</span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1.5rem", paddingTop: "1rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
              <a href={p.demo} style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--accent)", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}>Live Demo →</a>
              <a href={p.github} style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--accent)", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}>GitHub →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
