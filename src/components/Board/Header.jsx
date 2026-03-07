import { useTheme } from "../../store/ThemeContext";
import { ThemeToggle, Spinner } from "../UI";
import { PRIORITY_CONFIG } from "../../constants";

export default function Header({
  search, setSearch, filterPriority, setFilterPriority,
  totalTasks, doneTasks, loadingSuggestions, onAISuggest, onNewTask,
}) {
  const { theme } = useTheme();

  return (
    <header style={{
      borderBottom: `1px solid ${theme.border}`,
      padding: "0 28px",
      display: "flex", alignItems: "center", gap: 16,
      height: 60, flexShrink: 0,
      background: theme.headerBg,
      boxShadow: theme.name === "light" ? "0 1px 0 rgba(0,0,0,0.06)" : "none",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 10,
          background: `linear-gradient(135deg,${theme.accent},#4f8ef7)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 16, boxShadow: theme.glowAccent,
        }}>⬡</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: "-0.01em", color: theme.text }}>FlowBoard</div>
          <div style={{ fontSize: 10, color: theme.text3, letterSpacing: "0.04em", lineHeight: 1 }}>AI Project Manager</div>
        </div>
      </div>

      {/* Search + filter */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, maxWidth: 380, margin: "0 auto" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search tasks…"
            style={{ width: "100%", padding: "7px 12px 7px 32px", fontSize: 13 }}
          />
          <span style={{
            position: "absolute", left: 10, top: "50%",
            transform: "translateY(-50%)", color: theme.text3,
            fontSize: 13, pointerEvents: "none",
          }}>⌕</span>
        </div>
        <select
          value={filterPriority}
          onChange={e => setFilterPriority(e.target.value)}
          style={{ padding: "7px 10px", fontSize: 12, minWidth: 110 }}
        >
          <option value="all">All Priority</option>
          {Object.entries(PRIORITY_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginLeft: "auto" }}>
        <div style={{ fontSize: 12, color: theme.text3, fontFamily: "'JetBrains Mono',monospace" }}>
          <span style={{ color: theme.green }}>{doneTasks}</span>/{totalTasks} done
        </div>

        <ThemeToggle />

        <button
          onClick={onAISuggest}
          disabled={loadingSuggestions}
          style={{
            background: `${theme.accent}18`, border: `1px solid ${theme.accent}40`,
            borderRadius: theme.radiusSm, padding: "7px 14px",
            color: theme.accent2, fontSize: 12, fontWeight: 600,
            display: "flex", alignItems: "center", gap: 6,
            animation: loadingSuggestions ? "glow-pulse 1.5s infinite" : "none",
          }}
        >
          {loadingSuggestions ? <><Spinner size={12} />Thinking…</> : <>✦ AI Suggest</>}
        </button>

        <button
          onClick={onNewTask}
          style={{
            background: theme.accent, border: "none",
            borderRadius: theme.radiusSm, padding: "7px 16px",
            color: "#fff", fontSize: 12, fontWeight: 700,
            boxShadow: theme.glowAccent,
          }}
        >+ New Task</button>
      </div>
    </header>
  );
}
