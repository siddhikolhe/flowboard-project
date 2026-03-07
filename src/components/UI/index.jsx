import { useTheme } from "../../store/ThemeContext";
import { ASSIGNEES, ASSIGNEE_COLORS, PRIORITY_CONFIG, LABEL_COLORS } from "../../constants";

export function Avatar({ name, size = 24 }) {
  const idx = ASSIGNEES.indexOf(name);
  const color = ASSIGNEE_COLORS[idx % ASSIGNEE_COLORS.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: color + "30", border: `1.5px solid ${color}60`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.38, fontWeight: 700, color,
      flexShrink: 0, fontFamily: "'JetBrains Mono',monospace",
    }}>{name}</div>
  );
}

export function PriorityBadge({ priority }) {
  const cfg = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.medium;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 8px", borderRadius: 100,
      background: cfg.color + "18", border: `1px solid ${cfg.color}35`,
      fontSize: 11, fontWeight: 600, color: cfg.color, letterSpacing: "0.02em",
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: cfg.dot, flexShrink: 0 }} />
      {cfg.label}
    </span>
  );
}

export function LabelChip({ label }) {
  const color = LABEL_COLORS[label] || "#9090b0";
  return (
    <span style={{
      padding: "2px 7px", borderRadius: 100,
      background: color + "18", border: `1px solid ${color}30`,
      fontSize: 10, color, fontWeight: 600,
      letterSpacing: "0.04em", textTransform: "uppercase",
    }}>{label}</span>
  );
}

export function Spinner({ size = 16 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", flexShrink: 0,
      border: `2px solid rgba(124,106,247,0.2)`,
      borderTopColor: "var(--accent)",
      animation: "spin 0.7s linear infinite",
    }} />
  );
}

export function Toast({ toasts, remove }) {
  const { theme } = useTheme();
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          animation: "toast-in 0.3s ease forwards",
          background: t.type === "error"
            ? (theme.name === "dark" ? "#2a1010" : "#fff5f5")
            : theme.toastBg,
          border: `1px solid ${t.type === "error" ? "#f87171" : theme.accent}40`,
          borderRadius: theme.radius, padding: "12px 16px",
          display: "flex", alignItems: "center", gap: 10,
          fontSize: 13, color: theme.text, maxWidth: 320,
          boxShadow: theme.shadowModal,
        }}>
          <span style={{ fontSize: 16 }}>{t.type === "error" ? "⚠️" : "✨"}</span>
          <span>{t.msg}</span>
          <button onClick={() => remove(t.id)} style={{
            marginLeft: "auto", background: "none", border: "none",
            color: theme.text3, fontSize: 14, lineHeight: 1,
          }}>×</button>
        </div>
      ))}
    </div>
  );
}

export function ThemeToggle() {
  const { isDark, toggle, theme } = useTheme();
  return (
    <button
      onClick={toggle}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      style={{
        width: 38, height: 22, borderRadius: 11, border: "none",
        background: isDark ? "rgba(124,106,247,0.3)" : "rgba(99,85,232,0.15)",
        position: "relative", transition: "background 0.3s ease",
        flexShrink: 0,
      }}
    >
      <div style={{
        position: "absolute", top: 3, left: isDark ? 18 : 3,
        width: 16, height: 16, borderRadius: "50%",
        background: isDark ? theme.accent : theme.amber,
        transition: "left 0.25s cubic-bezier(0.34,1.56,0.64,1), background 0.3s",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 9,
      }}>
        {isDark ? "🌙" : "☀️"}
      </div>
    </button>
  );
}
