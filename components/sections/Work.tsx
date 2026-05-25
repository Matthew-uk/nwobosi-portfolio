"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project, type ProjectStatus } from "@/lib/projects";
import Reveal from "@/components/ui/Reveal";

/* ── Status pill ───────────────────────────────────────────────────────── */
const statusColors: Record<ProjectStatus, { bg: string; text: string }> = {
  Live: { bg: "rgba(184,255,92,0.12)", text: "#b8ff5c" },
  "In progress": { bg: "rgba(255,107,53,0.12)", text: "#ff6b35" },
  Concept: { bg: "rgba(255,255,255,0.07)", text: "#8a8a95" },
};

/* ── CSS-only generative visuals (fallback when no image is set) ───────── */
function ProjectVisual({ id }: { id: string }) {
  const base: React.CSSProperties = {
    width: "100%",
    height: "100%",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  switch (id) {
    case "edustack":
      return (
        <div style={{ ...base, background: "linear-gradient(135deg, #07070d 0%, #0a0a14 100%)" }}>
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "0.5rem",
              color: "rgba(184,255,92,0.2)",
              letterSpacing: "0.15em",
              overflow: "hidden",
              whiteSpace: "nowrap",
            }}
          >
            01001000 01010100 01001101 01001100 00100000 01000011 01010011 01010011
          </div>
          <span
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontWeight: 400,
              fontSize: "3rem",
              color: "rgba(139,92,246,0.7)",
              zIndex: 1,
              letterSpacing: "0.05em",
            }}
          >
            &lt;/&gt;
          </span>
        </div>
      );

    case "portfolioai":
      return (
        <div style={{ ...base, background: "linear-gradient(135deg, #070710 0%, #0d0d1a 100%)" }}>
          <div
            style={{
              position: "absolute",
              inset: 20,
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "0.5rem",
              background: "rgba(255,255,255,0.02)",
              overflow: "hidden",
            }}
          >
            <div style={{ height: "24px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.03)", display: "flex", alignItems: "center", gap: 6, padding: "0 10px" }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
              ))}
            </div>
            <div style={{ padding: 10, display: "flex", flexDirection: "column", gap: 6 }}>
              {[80, 60, 90, 50].map((w, i) => (
                <div key={i} style={{ height: 4, borderRadius: 2, width: `${w}%`, background: "rgba(255,255,255,0.07)" }} />
              ))}
            </div>
          </div>
          <span
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              fontFamily: "var(--font-instrument-serif), Georgia, serif",
              fontStyle: "italic",
              fontSize: "3.5rem",
              color: "rgba(139,92,246,0.45)",
              zIndex: 2,
              letterSpacing: "-0.03em",
            }}
          >
            AI
          </span>
        </div>
      );

    case "shiptrack":
      return (
        <div style={{ ...base, background: "linear-gradient(135deg, #070a0d 0%, #0a0f14 100%)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: "rgba(255,255,255,0.06)" }} />
          <div
            style={{
              position: "absolute",
              left: 0,
              width: "30%",
              height: 2,
              background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
              animation: "pulse-route 2.5s ease-in-out infinite",
            }}
          />
          {[0.15, 0.45, 0.75].map((pos, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${pos * 100}%`,
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: i === 1 ? "var(--accent)" : "var(--border-bright)",
                border: "2px solid var(--bg)",
              }}
            />
          ))}
        </div>
      );

    case "paystackkit":
      return (
        <div style={{ ...base, background: "#07070a", overflow: "hidden" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${(i / 12) * 100}%`,
                top: 0,
                bottom: 0,
                width: 1,
                background: "rgba(255,255,255,0.04)",
              }}
            />
          ))}
          <div style={{ zIndex: 1, textAlign: "center" }}>
            <div
              style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "0.6rem",
                color: "rgba(184,255,92,0.5)",
                letterSpacing: "0.15em",
                marginBottom: "0.5rem",
              }}
            >
              {"{ type-safe }"}
            </div>
            <div
              style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "1.6rem",
                color: "rgba(184,255,92,0.7)",
                letterSpacing: "0.05em",
              }}
            >
              SDK
            </div>
            <div
              style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "0.55rem",
                color: "rgba(255,255,255,0.2)",
                letterSpacing: "0.12em",
                marginTop: "0.5rem",
              }}
            >
              npm install paystack-kit
            </div>
          </div>
        </div>
      );

    default:
      return <div style={{ ...base, background: "var(--bg-elev)" }} />;
  }
}

/* ── Image visual with grayscale-to-color hover ───────────────────────── */
function ProjectImage({ src, alt, hovered }: { src: string; alt: string; hovered: boolean }) {
  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#07070a" }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 50vw"
        style={{
          objectFit: "cover",
          objectPosition: "top",
          filter: hovered ? "grayscale(0) brightness(1)" : "grayscale(1) brightness(0.85)",
          opacity: hovered ? 1 : 0.78,
          transform: hovered ? "scale(1.04)" : "scale(1)",
          transition:
            "filter 0.45s cubic-bezier(0.25,0.1,0.25,1), opacity 0.45s cubic-bezier(0.25,0.1,0.25,1), transform 0.6s cubic-bezier(0.25,0.1,0.25,1)",
        }}
      />
      {/* Subtle bottom gradient so status pill + chrome stays readable */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(7,7,10,0.25) 0%, rgba(7,7,10,0) 35%, rgba(7,7,10,0) 65%, rgba(7,7,10,0.55) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

/* ── Single card ───────────────────────────────────────────────────────── */
function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const { bg: pillBg, text: pillText } = statusColors[project.status];
  const hasUrl = Boolean(project.url);

  return (
    <motion.article
      initial={{ opacity: 0, y: reduced ? 0 : 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: reduced ? 0.01 : 0.55,
        delay: reduced ? 0 : delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? "var(--border-bright)" : "var(--border)"}`,
        borderRadius: "1rem",
        overflow: "hidden",
        background: "var(--bg-elev)",
        display: "flex",
        flexDirection: "column",
        cursor: "default",
        transition: "border-color 0.25s, transform 0.25s",
        transform: hovered && !reduced ? "scale(1.012)" : "scale(1)",
      }}
    >
      {/* Visual — 60% height */}
      <div
        style={{
          height: "clamp(180px, 22vw, 280px)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {project.image ? (
          <ProjectImage src={project.image} alt={`${project.title} preview`} hovered={hovered} />
        ) : (
          <ProjectVisual id={project.id} />
        )}
        {/* Status pill */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            padding: "0.25rem 0.65rem",
            borderRadius: "9999px",
            background: pillBg,
            color: pillText,
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {project.status}
        </div>
      </div>

      {/* Content area */}
      <div style={{ padding: "1.25rem 1.5rem 1.5rem", flex: 1, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {/* Tag + arrow row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              fontFamily: "var(--font-jetbrains-mono), monospace",
              fontSize: "0.6rem",
              letterSpacing: "0.12em",
              color: "var(--text-faint)",
              textTransform: "uppercase",
            }}
          >
            {project.num} · {project.tags.join(" · ")}
          </span>
          <ArrowAction project={project} hasUrl={hasUrl} />
        </div>

        <div>
          <h3
            style={{
              fontFamily: "var(--font-bebas-neue), var(--font-geist), system-ui, sans-serif",
              fontWeight: 700,
              fontSize: "1.2rem",
              letterSpacing: "-0.025em",
              color: "var(--text)",
              margin: "0 0 0.25rem",
            }}
          >
            {project.title}
          </h3>
          {project.client && (
            <p
              style={{
                fontFamily: "var(--font-jetbrains-mono), monospace",
                fontSize: "0.6rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--text-faint)",
                margin: "0 0 0.35rem",
              }}
            >
              Client · {project.client}
            </p>
          )}
          <p
            style={{
              fontSize: "0.8rem",
              fontStyle: "italic",
              color: "var(--accent)",
              fontFamily: "var(--font-instrument-serif), Georgia, serif",
              margin: 0,
            }}
          >
            {project.tagline}
          </p>
        </div>

        <p
          style={{
            fontSize: "0.85rem",
            color: "var(--text-muted)",
            lineHeight: 1.6,
            margin: 0,
            flex: 1,
          }}
        >
          {project.description}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "0.25rem" }}>
          {project.stack.map((s) => (
            <span
              key={s}
              style={{
                padding: "0.2rem 0.6rem",
                borderRadius: "9999px",
                border: "1px solid var(--border)",
                fontSize: "0.65rem",
                fontFamily: "var(--font-jetbrains-mono), monospace",
                color: "var(--text-faint)",
                letterSpacing: "0.04em",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

/* ── Arrow: clickable <a> when url is set, disabled span otherwise ────── */
function ArrowAction({ project, hasUrl }: { project: Project; hasUrl: boolean }) {
  const sharedStyle: React.CSSProperties = {
    width: 32,
    height: 32,
    borderRadius: "50%",
    border: "1px solid var(--border)",
    background: "transparent",
    color: "var(--text-muted)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.2s, color 0.2s, border-color 0.2s, transform 0.25s",
  };

  if (!hasUrl) {
    return (
      <span
        aria-hidden="true"
        style={{ ...sharedStyle, opacity: 0.35, cursor: "default" }}
      >
        <ArrowUpRight size={14} />
      </span>
    );
  }

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${project.title} live site`}
      style={{ ...sharedStyle, cursor: "pointer", textDecoration: "none" }}
      onMouseEnter={(e) => {
        const a = e.currentTarget;
        a.style.background = "var(--accent)";
        a.style.color = "#07070a";
        a.style.borderColor = "var(--accent)";
        a.style.transform = "rotate(-45deg)";
      }}
      onMouseLeave={(e) => {
        const a = e.currentTarget;
        a.style.background = "transparent";
        a.style.color = "var(--text-muted)";
        a.style.borderColor = "var(--border)";
        a.style.transform = "rotate(0deg)";
      }}
      onFocus={(e) => {
        const a = e.currentTarget;
        a.style.borderColor = "var(--accent)";
        a.style.color = "var(--accent)";
      }}
      onBlur={(e) => {
        const a = e.currentTarget;
        a.style.borderColor = "var(--border)";
        a.style.color = "var(--text-muted)";
      }}
    >
      <ArrowUpRight size={14} />
    </a>
  );
}

/* ── Grid layout ────────────────────────────────────────────────────────── */
export default function Work() {
  const count = String(projects.length).padStart(2, "0");

  return (
    <section
      id="work"
      style={{
        padding: "8rem 4vw",
        position: "relative",
        zIndex: 1,
        maxWidth: "var(--max-width)",
        margin: "0 auto",
        width: "100%",
      }}
    >
      {/* Header */}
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
          Selected work · {count} projects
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
          Things I&apos;ve{" "}
          <span
            style={{
              fontFamily: "var(--font-instrument-serif), Georgia, serif",
              fontStyle: "italic",
              color: "var(--accent)",
            }}
          >
            built
          </span>{" "}
          &amp; things I&apos;m{" "}
          <span
            style={{
              fontFamily: "var(--font-instrument-serif), Georgia, serif",
              fontStyle: "italic",
              color: "var(--accent)",
            }}
          >
            building.
          </span>
        </h2>
      </Reveal>

      {/* Asymmetric grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gap: "1.25rem",
        }}
      >
        {projects.map((p, i) => {
          const colSpan = p.span;
          return (
            <div
              key={p.id}
              style={{
                gridColumn: `span ${colSpan}`,
              }}
              className={`proj-col-${colSpan}`}
            >
              <ProjectCard project={p} delay={i * 0.08} />
            </div>
          );
        })}
      </div>

      {/* Responsive override */}
      <style>{`
        @media (max-width: 1023px) {
          .proj-col-7, .proj-col-5, .proj-col-6, .proj-col-4 {
            grid-column: span 6 !important;
          }
        }
        @media (max-width: 640px) {
          .proj-col-7, .proj-col-5, .proj-col-6, .proj-col-4 {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </section>
  );
}
