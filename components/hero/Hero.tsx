"use client";

import { motion, useReducedMotion } from "motion/react";
import TypedText from "./TypedText";

const metaItems = [
  { label: "Status", value: "Open to roles", dot: true },
  { label: "Focus", value: "Mobile · Web · Backend" },
  { label: "Based in", value: "Atlanta · Remote-first" },
  { label: "Years", value: "5+ shipping" },
];

const typedPhrases = [
  "building <em>products</em>",
  "building <em>Roomly</em>",
  "shipping <em>code</em>",
  "crafting <em>experiences</em>",
];

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const EASE_SPRING: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = (delay: number, reduced: boolean) => ({
  initial: { opacity: 0, y: reduced ? 0 : 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: reduced ? 0.01 : 0.7, delay: reduced ? 0 : delay, ease: EASE },
});

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      style={{
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "8rem 4vw 4rem",
        position: "relative",
        zIndex: 1,
        maxWidth: "var(--max-width)",
        margin: "0 auto",
        width: "100%",
      }}
    >
      {/* Availability badge */}
      <motion.div {...fadeUp(0, !!reduced)} style={{ marginBottom: "2.5rem" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.35rem 0.9rem",
            borderRadius: "9999px",
            border: "1px solid var(--border-bright)",
            background: "var(--surface)",
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--accent)",
              display: "inline-block",
              animation: "pulse-dot 2s ease-in-out infinite",
            }}
          />
          Available for work · Open to roles worldwide
        </span>
      </motion.div>

      {/* H1 — three lines, each rises up */}
      <div
        style={{
          overflow: "hidden",
          marginBottom: "2rem",
        }}
      >
        {/* Line 1: static */}
        <div style={{ overflow: "hidden" }}>
          <motion.h1
            initial={{ y: reduced ? 0 : "110%", opacity: 1 }}
            animate={{ y: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.8, delay: reduced ? 0 : 0.1, ease: EASE_SPRING }}
            style={{
              fontFamily: "var(--font-bebas-neue), var(--font-geist), system-ui, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(3rem, 8vw, 7.5rem)",
              letterSpacing: "-0.045em",
              lineHeight: 0.92,
              margin: 0,
              color: "var(--text)",
            }}
          >
            Software engineer
          </motion.h1>
        </div>

        {/* Line 2: typed cycling phrase */}
        <div style={{ overflow: "hidden" }}>
          <motion.div
            initial={{ y: reduced ? 0 : "110%", opacity: 1 }}
            animate={{ y: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.8, delay: reduced ? 0 : 0.25, ease: EASE_SPRING }}
            style={{
              fontFamily: "var(--font-bebas-neue), var(--font-geist), system-ui, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(3rem, 8vw, 7.5rem)",
              letterSpacing: "-0.045em",
              lineHeight: 0.92,
              color: "var(--text)",
            }}
          >
            <TypedText
              strings={typedPhrases}
              className="typed-line2"
            />
          </motion.div>
        </div>

        {/* Line 3: static */}
        <div style={{ overflow: "hidden" }}>
          <motion.h1
            initial={{ y: reduced ? 0 : "110%", opacity: 1 }}
            animate={{ y: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.8, delay: reduced ? 0 : 0.4, ease: EASE_SPRING }}
            style={{
              fontFamily: "var(--font-bebas-neue), var(--font-geist), system-ui, sans-serif",
              fontWeight: 700,
              fontSize: "clamp(3rem, 8vw, 7.5rem)",
              letterSpacing: "-0.045em",
              lineHeight: 0.92,
              margin: 0,
              color: "var(--text)",
            }}
          >
            that{" "}
            <span
              style={{
                fontFamily: "var(--font-instrument-serif), Georgia, serif",
                fontStyle: "italic",
                color: "var(--accent)",
              }}
            >
              ship.
            </span>
          </motion.h1>
        </div>
      </div>

      {/* Sub paragraph */}
      <motion.p {...fadeUp(0.55, !!reduced)} style={{ maxWidth: 560, marginBottom: "3rem" }}>
        <span
          style={{
            fontSize: "clamp(1rem, 1.5vw, 1.15rem)",
            color: "var(--text-muted)",
            lineHeight: 1.65,
          }}
        >
          I&apos;m Nwobosi Godson — a software developer based in{" "}
          <span style={{ color: "var(--text)" }}>Atlanta</span> with{" "}
          <span style={{ color: "var(--text)" }}>5+ years</span> shipping
          mobile, web, and real-time systems for clients worldwide. I
          specialise in React Native, Next.js, and pragmatic systems design —
          currently building{" "}
          <span style={{ color: "var(--text)" }}>Roomly</span> while taking on
          gigs for startups and large-scale platforms alike.{" "}
          <span style={{ color: "var(--text)" }}>Available worldwide.</span>
        </span>
      </motion.p>

      {/* Meta strip */}
      <motion.div {...fadeUp(0.68, !!reduced)} style={{ marginBottom: "3rem" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: "0 2rem",
            maxWidth: 600,
            paddingTop: "1.5rem",
            borderTop: "1px solid var(--border)",
          }}
        >
          {metaItems.map((item) => (
            <div key={item.label} style={{ paddingBottom: "0.25rem" }}>
              <p
                style={{
                  fontFamily: "var(--font-jetbrains-mono), monospace",
                  fontSize: "0.65rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-faint)",
                  margin: "0 0 0.35rem",
                }}
              >
                {item.label}
              </p>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text)",
                  margin: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                }}
              >
                {item.dot && (
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--accent)",
                      display: "inline-block",
                      animation: "pulse-dot 2s ease-in-out infinite",
                    }}
                  />
                )}
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* CTAs */}
      <motion.div
        {...fadeUp(0.8, !!reduced)}
        style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
      >
        <a
          href="#work"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.75rem 1.75rem",
            borderRadius: "9999px",
            background: "var(--accent)",
            color: "#07070a",
            fontWeight: 600,
            fontSize: "0.9rem",
            textDecoration: "none",
            transition: "opacity 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.opacity = "0.88";
            el.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }}
        >
          See my work →
        </a>
        <a
          href="#contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "0.75rem 1.75rem",
            borderRadius: "9999px",
            border: "1px solid var(--border-bright)",
            color: "var(--text)",
            fontWeight: 500,
            fontSize: "0.9rem",
            textDecoration: "none",
            transition: "border-color 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.borderColor = "var(--accent)";
            el.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.borderColor = "var(--border-bright)";
            el.style.transform = "translateY(0)";
          }}
        >
          Get in touch
        </a>
      </motion.div>

      {/* Bottom: scroll cue (centered) */}
      <motion.div
        {...fadeUp(1.0, !!reduced)}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-jetbrains-mono), monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--text-faint)",
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 40,
            background: "var(--accent)",
            animation: "scroll-cue 2s ease-in-out infinite",
          }}
        />
      </motion.div>

      {/* typed.js em → accent color */}
      <style>{`
        .typed-line2 em {
          font-family: var(--font-instrument-serif), Georgia, serif;
          font-style: italic;
          color: var(--accent);
          font-weight: 400;
        }
        .typed-cursor {
          color: var(--accent);
          font-weight: 300;
        }
      `}</style>
    </section>
  );
}
