import React, { useEffect, useRef } from "react";

const words = ["React Developer.", "FastAPI Engineer.", "Problem Solver.", "UI Craftsman."];

export default function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    let wi = 0, ci = 0, deleting = false;
    let timer;
    function type() {
      const word = words[wi];
      if (!deleting) {
        ci++;
        if (typedRef.current) typedRef.current.textContent = word.slice(0, ci);
        if (ci === word.length) { deleting = true; timer = setTimeout(type, 1800); return; }
      } else {
        ci--;
        if (typedRef.current) typedRef.current.textContent = word.slice(0, ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      }
      timer = setTimeout(type, deleting ? 60 : 100);
    }
    type();
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" style={{ minHeight: "92vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 3rem", position: "relative", overflow: "hidden" }}>

      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(99,102,241,0.08) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(0,245,200,0.05) 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />

      {/* Badge */}
      <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(0,245,200,0.08)", border: "1px solid rgba(0,245,200,0.2)", padding: "0.4rem 1rem", borderRadius: "100px", fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "2px", marginBottom: "2rem", width: "fit-content", animation: "fadeUp 0.5s ease both" }}>
        <span style={{ width: "6px", height: "6px", background: "var(--accent)", borderRadius: "50%", animation: "pulse 2s infinite" }} />
        AVAILABLE FOR WORK
      </div>

      {/* Name — scaled down for long name */}
      <h1 style={{ fontFamily: "var(--display)", fontSize: "clamp(2.4rem, 6vw, 5.5rem)", fontWeight: 800, lineHeight: 1, letterSpacing: "-2px", marginBottom: "1.5rem", animation: "fadeUp 0.6s 0.1s ease both" }}>
        Amegwu<br />
        <span style={{ WebkitTextStroke: "1px rgba(230,237,243,0.25)", color: "transparent" }}>Christian</span>
        <span style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>.</span>
      </h1>

      {/* Typing subtitle */}
      <p style={{ fontFamily: "var(--mono)", fontSize: "0.95rem", color: "var(--muted)", marginBottom: "3rem", animation: "fadeUp 0.6s 0.2s ease both", lineHeight: 1.6 }}>
        Full-Stack Developer &mdash; <span ref={typedRef} /><span style={{ color: "var(--accent)", animation: "blink 1s infinite" }}>|</span>
      </p>

      {/* CTA */}
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "fadeUp 0.6s 0.3s ease both" }}>
        <a href="#projects" className="btn-main">View Projects →</a>
        <a href="#contact" className="btn-outline">Get In Touch</a>
      </div>

      {/* Scroll */}
      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--muted)", letterSpacing: "3px", animation: "fadeUp 0.6s 0.6s ease both" }}>
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, var(--accent), transparent)" }} />
        SCROLL
      </div>

      {/* Info Card */}
      <div className="hero-card-box" style={{ position: "absolute", top: "50%", right: "3rem", transform: "translateY(-50%)", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: "20px", padding: "2rem", width: "340px", animation: "fadeIn 0.8s 0.4s ease both" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "1.5rem", paddingBottom: "1.2rem", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ width: "52px", height: "52px", background: "linear-gradient(135deg, var(--accent), var(--accent2))", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", fontWeight: 700, color: "#060810", flexShrink: 0, fontFamily: "var(--display)" }}>AC</div>
          <div>
            <div style={{ fontFamily: "var(--display)", fontSize: "1.05rem", fontWeight: 700, marginBottom: "3px" }}>Amegwu Christian</div>
            <div style={{ fontFamily: "var(--body)", fontSize: "0.78rem", color: "var(--muted)" }}>Full-Stack Web Developer</div>
          </div>
        </div>
        {[
          { label: "STACK",      val: "React · FastAPI",  green: false },
          { label: "DATABASE",   val: "MySQL",             green: false },
          { label: "GITHUB",     val: "Allen255-dev",      green: false },
          { label: "STATUS",     val: "● Open to Work",    green: true  },
        ].map((row) => (
          <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.72rem", color: "var(--muted)", letterSpacing: "1.5px" }}>{row.label}</span>
            <span style={{ fontFamily: "var(--mono)", fontSize: "0.85rem", color: row.green ? "#4ade80" : "var(--accent)", fontWeight: 600 }}>{row.val}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
