"use client";

const socials = [
  { href: "https://github.com/nwobosi-godson", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/nwobosi-godson/",
    label: "LinkedIn",
  },
  { href: "https://x.com/nwobosigodson", label: "X" },
  { href: "mailto:nwobosigodson@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "2rem 4vw",
        position: "relative",
        zIndex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1rem",
        maxWidth: "var(--max-width)",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-jetbrains-mono), monospace",
          fontSize: "0.65rem",
          letterSpacing: "0.08em",
          color: "var(--text-faint)",
          margin: 0,
        }}
      >
        © 2026 Nwobosi Godson · Crafted with care.
      </p>

      <div style={{ display: "flex", gap: "0.25rem" }}>
        {socials.map(({ href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            style={{
              padding: "0.35rem 0.6rem",
              borderRadius: "0.5rem",
              color: "var(--text-faint)",
              transition: "color 0.2s, background 0.2s",
              textDecoration: "none",
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.08em",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.color = "var(--accent)";
              el.style.background = "var(--surface)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.color = "var(--text-faint)";
              el.style.background = "transparent";
            }}
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
