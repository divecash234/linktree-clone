import { useState } from "react";

const links = [
  { emoji: "🌐", label: "My Portfolio", href: "https://www.linkedin.com/in/divine-madukaku" },
  { emoji: "💻", label: "GitHub", href: "https://github.com/divecash234" },
  { emoji: "🐦", label: "Twitter / X", href: "https://twitter.com/divineche40500" },
  { emoji: "💼", label: "LinkedIn", href: "https://www.linkedin.com/in/divine-madukaku" },
  { emoji: "📧", label: "Email Me", href: "mailto:1312110az@gmail.com" },
];

function LinkButton({ emoji, label, href }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "block",
        textDecoration: "none",
        background: "white",
        color: "#333",
        padding: "15px",
        borderRadius: "8px",
        fontWeight: "bold",
        fontFamily: "Arial, sans-serif",
        transition: "transform 0.2s ease, background 0.2s ease",
        transform: hovered ? "scale(1.03)" : "scale(1)",
        backgroundColor: hovered ? "#f0f0f0" : "white",
      }}
    >
      {emoji} {label}
    </a>
  );
}

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ width: "100%", maxWidth: 400, padding: 20, textAlign: "center" }}>

        {/* Profile */}
        <header style={{ marginBottom: 25 }}>
          <img
            src=""
            alt="Profile"
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid white",
              marginBottom: 15,
            }}
          />
          <h1 style={{ color: "white", marginBottom: 5 }}>Divine</h1>
          <p style={{ color: "#e0e0e0" }}>Web Developer | Tech Intern</p>
        </header>

        {/* Links */}
        <main style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          {links.map((link) => (
            <LinkButton key={link.label} {...link} />
          ))}
        </main>

        {/* Footer */}
        <footer style={{ marginTop: 30, color: "#ddd", fontSize: 14 }}>
          <p>© 2026 Divinekash</p>
        </footer>

      </div>
    </div>
  );
}