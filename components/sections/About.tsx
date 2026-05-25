import Reveal from "@/components/ui/Reveal";

const stats = [
  { value: "5+", label: "Years shipping production code" },
  { value: "B.Sc", label: "Computer Science" },
  { value: "40+", label: "Students taught globally" },
  { value: "1", label: "Venture operated (Roomly)" },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "8rem 4vw",
        position: "relative",
        zIndex: 1,
        maxWidth: "var(--max-width)",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <Reveal>
        <p
          style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--text-faint)",
            marginBottom: "0.75rem",
          }}
        >
          About
        </p>
        <h2
          style={{
            fontFamily: "var(--font-bebas-neue), var(--font-geist), system-ui, sans-serif",
            fontWeight: 700,
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: "var(--text)",
            margin: "0 0 4rem",
          }}
        >
          Engineer,{" "}
          <span
            style={{
              fontFamily: "var(--font-instrument-serif), Georgia, serif",
              fontStyle: "italic",
              color: "var(--accent)",
            }}
          >
            educator
          </span>
          , builder.
        </h2>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "start",
        }}
        className="about-grid"
      >
        {/* Left: prose */}
        <Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <p style={{ fontSize: "1rem", color: "var(--text-muted)", lineHeight: 1.7, margin: 0 }}>
              I&apos;m a software developer based in{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>Atlanta</strong>,
              with a B.Sc. in Computer Science and{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>5+ years</strong>{" "}
              shipping production code for clients around the world — from small
              businesses to large-scale platforms. I work{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>
                remote-first and open to roles anywhere
              </strong>
              , and I partner with teams across every time zone.
            </p>

            <p style={{ fontSize: "1rem", color: "var(--text-muted)", lineHeight: 1.7, margin: 0 }}>
              My day-to-day blends three things:{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>
                building products end-to-end
              </strong>{" "}
              (mobile and web), running{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>
                Roomly
              </strong>{" "}
              — my own accommodation booking platform — and{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>
                developing curriculum and teaching code
              </strong>{" "}
              professionally to students globally.
            </p>

            {/* Pull quote */}
            <blockquote
              style={{
                borderLeft: "3px solid var(--accent)",
                paddingLeft: "1.25rem",
                margin: "0.5rem 0",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-instrument-serif), Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "1.1rem",
                  color: "var(--text)",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                &ldquo;I care less about trendy stacks and more about whether the
                product ships, works, and changes something for the user.&rdquo;
              </p>
            </blockquote>

            <p style={{ fontSize: "1rem", color: "var(--text-muted)", lineHeight: 1.7, margin: 0 }}>
              I take on gigs of every size — from focused MVPs for early-stage
              founders to long-running engagements with established teams. Track
              record:{" "}
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>
                finest projects, on time, end-to-end ownership
              </strong>
              .
            </p>
          </div>
        </Reveal>

        {/* Right: 2×2 stats */}
        <Reveal delay={0.15}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "2rem",
            }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p
                  style={{
                    fontFamily: "var(--font-instrument-serif), Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "3.5rem",
                    color: "var(--accent)",
                    margin: "0 0 0.4rem",
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.value}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-jetbrains-mono), monospace",
                    fontSize: "0.65rem",
                    letterSpacing: "0.08em",
                    color: "var(--text-faint)",
                    textTransform: "uppercase",
                    margin: 0,
                    lineHeight: 1.4,
                  }}
                >
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}
