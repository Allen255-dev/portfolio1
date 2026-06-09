import React from "react";

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const WhatsappIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.055 23.27a.75.75 0 0 0 .916.932l5.515-1.446A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.713 9.713 0 0 1-4.953-1.355l-.355-.211-3.674.964.982-3.589-.232-.369A9.715 9.715 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
  </svg>
);

const socials = [
  { icon: "✉", label: "amegwu255@gmail.com", href: "mailto:amegwu255@gmail.com" },
  { icon: "𝕏", label: "@amegwuc", href: "https://x.com/amegwuc?s=11" },
  { icon: <GithubIcon />, label: "Allen255-dev", href: "https://github.com/Allen255-dev" },
  { icon: <WhatsappIcon />, label: "WhatsApp", href: "https://wa.me/2347047013669" },
];

export default function Footer() {
  return (
    <footer style={{ padding: "2.5rem 3rem", borderTop: "1px solid rgba(255,255,255,0.07)", background: "rgba(0,0,0,0.3)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2rem" }}>

        {/* Brand */}
        <div>
          <div style={{ fontFamily: "var(--mono)", fontSize: "1rem", color: "var(--accent)", letterSpacing: "2px", marginBottom: "0.4rem" }}>
            &lt;<span style={{ color: "var(--text)" }}>DevMark</span>/&gt;
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--muted)", letterSpacing: "1px" }}>
            Amegwu Christian &nbsp;·&nbsp; Full-Stack Web Developer
          </div>
        </div>

        {/* Socials */}
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
              style={{ width: "38px", height: "38px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--muted)", fontSize: "1rem", textDecoration: "none", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(0,245,200,0.4)"; e.currentTarget.style.color = "var(--accent)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"; e.currentTarget.style.color = "var(--muted)"; }}>
              {s.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--muted)" }}>
          © {new Date().getFullYear()} &nbsp;·&nbsp; Built by <span style={{ color: "var(--accent)" }}>Amegwu Christian</span>
        </div>
      </div>
    </footer>
  );
}
