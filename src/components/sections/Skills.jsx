import React, { useEffect, useRef } from "react";

const groups = [
  { category: "Frontend", items: [{ name: "React", level: 90 }, { name: "JavaScript", level: 88 }, { name: "HTML / CSS", level: 95 }, { name: "Tailwind", level: 80 }] },
  { category: "Backend", items: [{ name: "Python", level: 85 }, { name: "FastAPI", level: 80 }, { name: "Node.js", level: 75 }, { name: "REST APIs", level: 88 }] },
  { category: "Tools & DB", items: [{ name: "MySQL", level: 78 }, { name: "Git / GitHub", level: 90 }, { name: "Docker", level: 65 }, { name: "Linux", level: 82 }] },
];

export default function Skills() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.querySelectorAll(".skill-fill").forEach((b) => { b.style.width = b.dataset.w + "%"; });
      }),
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" style={{ background: "linear-gradient(180deg, var(--bg) 0%, rgba(0,245,200,0.02) 50%, var(--bg) 100%)" }}>
      <div className="section-label">03 — Skills</div>
      <h2 className="section-heading reveal"><span>Tech Stack</span></h2>

      <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem", marginTop: "3rem" }}>
        {groups.map((g) => (
          <div key={g.category} className="reveal" style={{ background: "var(--glass)", border: "1px solid var(--glass-border)", borderRadius: "16px", padding: "1.5rem", backdropFilter: "blur(10px)" }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--accent2)", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "1.5rem", paddingBottom: "0.8rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
              {g.category}
            </div>
            {g.items.map((skill) => (
              <div key={skill.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                <span style={{ fontSize: "0.85rem", color: "var(--text)" }}>{skill.name}</span>
                <div style={{ width: "100px", height: "2px", background: "rgba(255,255,255,0.06)", borderRadius: "2px", overflow: "hidden" }}>
                  <div className="skill-fill" data-w={skill.level} style={{ width: "0%", height: "100%", background: "linear-gradient(90deg, var(--accent), var(--accent2))", transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
