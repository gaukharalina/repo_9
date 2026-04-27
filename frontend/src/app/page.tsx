export default function Home() {
  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "2rem",
        gap: "2rem",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
          maxWidth: "560px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: "var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
          }}
        >
          ▲
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: "2.25rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          Next.js App Router
        </h1>

        <p
          style={{
            margin: 0,
            color: "var(--muted)",
            fontSize: "1.05rem",
            lineHeight: 1.6,
          }}
        >
          Your new project is ready. Edit{" "}
          <code
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              padding: "2px 6px",
              fontSize: "0.9em",
              color: "var(--text)",
            }}
          >
            src/app/page.tsx
          </code>{" "}
          to get started.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1rem",
          width: "100%",
          maxWidth: 560,
        }}
      >
        {[
          {
            label: "Documentation",
            href: "https://nextjs.org/docs",
            desc: "Learn about Next.js features and API.",
          },
          {
            label: "App Router",
            href: "https://nextjs.org/docs/app",
            desc: "Layouts, Server Components, and more.",
          },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.4rem",
              padding: "1.25rem",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              transition: "border-color 0.15s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "var(--accent)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = "var(--border)")
            }
          >
            <span style={{ fontWeight: 600, fontSize: "0.95rem" }}>
              {item.label} →
            </span>
            <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
              {item.desc}
            </span>
          </a>
        ))}
      </div>
    </main>
  );
}
