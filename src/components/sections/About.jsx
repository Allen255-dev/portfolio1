import React from "react";

const stats = [
  { num: "2+", label: "Years Exp" },
  { num: "10+", label: "Projects" },
  { num: "5+", label: "Clients" },
  { num: "∞", label: "Coffee" },
];

export default function About() {
  return (
    <section id="about" style={{ background: "linear-gradient(180deg, var(--bg) 0%, rgba(99,102,241,0.03) 50%, var(--bg) 100%)" }}>
      <div className="section-label">01 — About</div>
      <h2 className="section-heading reveal"><span>Who I Am</span></h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start", marginTop: "3rem" }}>
        <div className="reveal">
          {[
            "I'm <strong>Amegwu Christian</strong>, a passionate Full-Stack Web Developer who loves crafting digital experiences that are as functional as they are beautiful.",
            "I specialize in <strong>React</strong> on the frontend and <strong>Python / FastAPI</strong> on the backend, with a strong focus on clean code, performance, and developer experience.",
            "When I'm not coding, I'm exploring new technologies, contributing to open source, and building tools that solve real problems.",
          ].map((p, i) => (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} style={{ color: "var(--muted)", lineHeight: 1.9, marginBottom: "1rem", fontSize: "0.95rem" }} />
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginTop: "2rem" }}>
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: "center", padding: "1.2rem", background: "var(--glass)", border: "1px solid var(--glass-border)", borderRadius: "12px", backdropFilter: "blur(10px)" }}>
                <div style={{ fontSize: "1.8rem", fontWeight: 800, fontFamily: "var(--mono)", background: "linear-gradient(135deg, var(--accent), var(--accent2))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.num}</div>
                <div style={{ fontSize: "0.65rem", color: "var(--muted)", marginTop: "4px", letterSpacing: "1px", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal" style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "16px", padding: "1.5rem", fontFamily: "var(--mono)", fontSize: "0.78rem", lineHeight: 2, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, var(--accent), var(--accent2), var(--accent3))" }} />
          <div style={{ display: "flex", gap: "6px", marginBottom: "1.2rem" }}>
            {["#ff5f57","#febc2e","#28c840"].map((c) => <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />)}
          </div>
          <span style={{ color: "#546e7a" }}>{"// my philosophy"}</span><br /><br />
          <span style={{ color: "#c792ea" }}>{"const "}</span>
          <span style={{ color: "var(--accent)" }}>{"developer"}</span>
          {" = {"}<br />
          {"  name: "}<span style={{ color: "#c3e88d" }}>{'"Amegwu Christian"'}</span>{","}<br />
          {"  brand: "}<span style={{ color: "#c3e88d" }}>{'"<DevMark/>"'}</span>{","}<br />
          {"  passion: "}<span style={{ color: "#c3e88d" }}>{'"building great UX"'}</span>{","}<br />
          {"  approach: ["}<br />
          {"    "}<span style={{ color: "#c3e88d" }}>{'"clean code"'}</span>{","}<br />
          {"    "}<span style={{ color: "#c3e88d" }}>{'"performance first"'}</span>{","}<br />
          {"    "}<span style={{ color: "#c3e88d" }}>{'"user empathy"'}</span><br />
          {"  ],"}<br />
          {"  available: "}<span style={{ color: "#c792ea" }}>{"true"}</span><br />
          {"};"}<br /><br />
          <span style={{ color: "#546e7a" }}>{"// always learning..."}</span>
        </div>
      </div>
    </section>
  );
}
