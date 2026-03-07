import { useTheme } from "../../store/ThemeContext";
import { PriorityBadge, Spinner } from "../UI";

export default function AISuggestionsBanner({ show, loading, suggestions, onAdd, onClose }) {
  const { theme } = useTheme();
  if (!show) return null;

  return (
    <div style={{
      borderBottom: `1px solid ${theme.accent}30`,
      background: theme.name === "dark" ? `${theme.accent}08` : `${theme.accent}05`,
      padding: "12px 28px",
      display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
    }}>
      <span style={{ fontSize: 12, color: theme.accent2, fontWeight: 700, flexShrink: 0 }}>✦ AI Suggestions</span>
      {loading && (
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: theme.text3 }}>
          <Spinner size={12} />Generating ideas…
        </div>
      )}
      {suggestions.map((s, i) => (
        <div key={i} style={{
          background: theme.surface2,
          border: `1px solid ${theme.accent}25`,
          borderRadius: theme.radiusSm,
          padding: "6px 12px",
          display: "flex", alignItems: "center", gap: 8,
          animation: "slideIn 0.2s ease forwards",
          animationDelay: `${i * 0.05}s`, opacity: 0,
        }}>
          <PriorityBadge priority={s.priority} />
          <span style={{ fontSize: 12, color: theme.text }}>{s.title}</span>
          <button onClick={() => onAdd(s)} style={{
            background: theme.accent, border: "none", borderRadius: 4,
            padding: "2px 8px", color: "#fff", fontSize: 11, fontWeight: 700,
          }}>Add</button>
        </div>
      ))}
      <button onClick={onClose} style={{
        marginLeft: "auto", background: "none", border: "none",
        color: theme.text3, fontSize: 14,
      }}>×</button>
    </div>
  );
}
