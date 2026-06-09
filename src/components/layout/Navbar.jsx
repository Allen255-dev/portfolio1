import React, { useState, useEffect } from "react";

const links = ["about", "projects", "skills", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.4 }
    );
    links.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 3rem", background: "rgba(6,8,16,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
      <a href="#hero" style={{ fontFamily: "var(--mono)", fontSize: "1rem", color: "var(--accent)", letterSpacing: "2px", textDecoration: "none" }}>
        &lt;<span style={{ color: "var(--text)" }}>DevMark</span>/&gt;
      </a>
      <ul className="nav-links-ul" style={{ display: "flex", gap: "2rem", listStyle: "none" }}>
        {links.map((id) => (
          <li key={id}>
            <a href={`#${id}`} style={{ fontFamily: "var(--mono)", fontSize: "0.72rem", color: active === id ? "var(--accent)" : "var(--muted)", textDecoration: "none", letterSpacing: "2px", textTransform: "uppercase", transition: "color 0.2s" }}>
              <span style={{ display: "inline-block", width: "4px", height: "4px", background: "var(--accent)", borderRadius: "50%", marginRight: "6px", verticalAlign: "middle" }} />
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
