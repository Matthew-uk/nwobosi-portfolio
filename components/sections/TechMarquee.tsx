const items = [
  "React Native",
  "Next.js 15",
  "TypeScript",
  "Node.js",
  "Mapbox GL",
  "MongoDB",
  "Expo",
  "Paystack",
  "Tailwind",
];

const renderItems = () =>
  items.map((item) => (
    <span key={item} style={{ display: "inline-flex", alignItems: "center", gap: "1.5rem" }}>
      {item}
      <span style={{ color: "var(--accent)" }}>✦</span>
    </span>
  ));

export default function TechMarquee() {
  return (
    <div
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
        position: "relative",
        zIndex: 1,
        padding: "1rem 0",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: "marquee 28s linear infinite",
          gap: "1.5rem",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "1.5rem",
            fontFamily: "var(--font-instrument-serif), Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: "var(--text-muted)",
            whiteSpace: "nowrap",
            paddingRight: "1.5rem",
          }}
        >
          {renderItems()}
        </span>
        {/* duplicate for seamless loop */}
        <span
          aria-hidden
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "1.5rem",
            fontFamily: "var(--font-instrument-serif), Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: "var(--text-muted)",
            whiteSpace: "nowrap",
            paddingRight: "1.5rem",
          }}
        >
          {renderItems()}
        </span>
      </div>
    </div>
  );
}
