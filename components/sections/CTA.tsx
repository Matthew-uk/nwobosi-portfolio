"use client";

import Reveal from "@/components/ui/Reveal";

export default function CTA() {
  return (
    <section
      id="contact"
      style={{
        padding: "8rem 4vw",
        position: "relative",
        zIndex: 1,
        textAlign: "center",
      }}
    >
      {/* Glow blob */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "60vw",
          height: "40vw",
          background: "radial-gradient(ellipse, rgba(184,255,92,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", maxWidth: 720, margin: "0 auto" }}>
        <Reveal>
          <h2
            style={{
              fontFamily: "var(--font-bebas-neue), var(--font-geist), system-ui, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              color: "var(--text)",
              margin: "0 0 1.25rem",
            }}
          >
            Have a product that needs{" "}
            <span
              style={{
                fontFamily: "var(--font-instrument-serif), Georgia, serif",
                fontStyle: "italic",
                color: "var(--accent)",
              }}
            >
              shipping?
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p
            style={{
              fontSize: "1.05rem",
              color: "var(--text-muted)",
              lineHeight: 1.65,
              margin: "0 0 2.5rem",
            }}
          >
            I&apos;m available for full-time, contract, and select collaborations. The
            fastest way to reach me is below.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div
            style={{
              display: "flex",
              gap: "0.75rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="mailto:nwobosigodson@gmail.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0.85rem 1.75rem",
                borderRadius: "9999px",
                background: "var(--accent)",
                color: "#07070a",
                fontWeight: 600,
                fontSize: "0.95rem",
                textDecoration: "none",
                transition: "opacity 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.opacity = "0.88";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
              }}
            >
              nwobosigodson@gmail.com →
            </a>
            <a
              href="/nwobosi-godson-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0.85rem 1.75rem",
                borderRadius: "9999px",
                border: "1px solid var(--border-bright)",
                color: "var(--text)",
                fontWeight: 500,
                fontSize: "0.95rem",
                textDecoration: "none",
                transition: "border-color 0.2s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "var(--accent)";
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "var(--border-bright)";
                el.style.transform = "translateY(0)";
              }}
            >
              Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
