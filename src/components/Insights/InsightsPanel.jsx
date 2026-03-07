import { useTheme } from "../../store/ThemeContext";
import { COLUMNS, PRIORITY_CONFIG } from "../../constants";
import { isOverdue } from "../../utils";

export default function InsightsPanel({ tasks }) {
  const { theme } = useTheme();
  const total = tasks.length;
  const byCol = Object.fromEntries(COLUMNS.map(c => [c.id, tasks.filter(t => t.column === c.id).length]));
  const byPri = Object.fromEntries(Object.keys(PRIORITY_CONFIG).map(p => [p, tasks.filter(t => t.priority === p).length]));
  const overdueCount = tasks.filter(t => isOverdue(t.due) && t.column !== "done").length;
  const totalEffort = tasks.reduce((s, t) => s + (t.effort || 0), 0);
  const doneEffort = tasks.filter(t => t.column === "done").reduce((s, t) => s + (t.effort || 0), 0);
  const velocity = Math.round((doneEffort / Math.max(totalEffort, 1)) * 100);

  const weekData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - 6 + i);
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    const count = tasks.filter(t => new Date(t.created).toDateString() === d.toDateString()).length;
    return { label, count };
  });
  const maxCount = Math.max(...weekData.map(d => d.count), 1);

  const card = { background: theme.surface2, border: `1px solid ${theme.border}`, borderRadius: theme.radius, padding: 16, marginBottom: 0 };
  const label = { fontSize: 11, color: theme.text3, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingLeft: 20, borderLeft: `1px solid ${theme.border}` }}>
      <h3 style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.04em", color: theme.text }}>Insights</h3>

      {/* Velocity */}
      <div style={card}>
        <div style={label}>Sprint Velocity</div>
        <div style={{ fontSize: 32, fontWeight: 800, color: theme.accent2, fontFamily: "'JetBrains Mono',monospace" }}>{velocity}%</div>
        <div style={{ fontSize: 12, color: theme.text3, marginTop: 2 }}>{doneEffort} / {totalEffort} pts completed</div>
        <div style={{ marginTop: 10, background: theme.surface3, borderRadius: 4, height: 6, overflow: "hidden" }}>
          <div style={{
            height: "100%", borderRadius: 4,
            background: `linear-gradient(90deg,${theme.accent},${theme.accent2})`,
            width: `${velocity}%`, transition: "width 0.5s ease",
          }} />
        </div>
      </div>

      {/* Board status */}
      <div style={card}>
        <div style={label}>Board Status</div>
        {COLUMNS.map(c => (
          <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: c.color, flexShrink: 0 }} />
            <span style={{ flex: 1, fontSize: 12, color: theme.text2 }}>{c.label}</span>
            <span style={{ fontSize: 12, color: theme.text, fontFamily: "'JetBrains Mono',monospace" }}>{byCol[c.id] || 0}</span>
            <div style={{ width: 50, background: theme.surface3, borderRadius: 2, height: 3 }}>
              <div style={{ height: "100%", borderRadius: 2, background: c.color, opacity: 0.7, width: `${((byCol[c.id] || 0) / Math.max(total, 1)) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Priority mix */}
      <div style={card}>
        <div style={label}>Priority Mix</div>
        <div style={{ display: "flex", gap: 4, height: 32, borderRadius: 6, overflow: "hidden" }}>
          {Object.entries(PRIORITY_CONFIG).map(([k, v]) =>
            byPri[k] > 0 && (
              <div key={k} style={{
                flex: byPri[k], background: v.dot + "50",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 10, color: v.color, fontWeight: 700,
                borderRight: `2px solid ${theme.surface2}`,
              }}>{byPri[k]}</div>
            )
          )}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
          {Object.entries(PRIORITY_CONFIG).map(([k, v]) => (
            <span key={k} style={{ fontSize: 10, color: v.color, display: "flex", alignItems: "center", gap: 3 }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: v.dot }} />
              {v.label}
            </span>
          ))}
        </div>
      </div>

      {/* Activity chart */}
      <div style={card}>
        <div style={label}>Task Creation</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 50 }}>
          {weekData.map((d, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{
                width: "100%", borderRadius: "3px 3px 0 0",
                height: d.count ? `${(d.count / maxCount) * 44}px` : "4px",
                background: d.count
                  ? `linear-gradient(to top,${theme.accent},${theme.accent2})`
                  : theme.surface3,
                transition: "height 0.3s ease",
              }} />
              <span style={{ fontSize: 9, color: theme.text3 }}>{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Overdue alert */}
      {overdueCount > 0 && (
        <div style={{
          background: `${theme.red}10`, border: `1px solid ${theme.red}30`,
          borderRadius: theme.radius, padding: 12,
          display: "flex", gap: 8, alignItems: "flex-start",
        }}>
          <span style={{ fontSize: 16, flexShrink: 0 }}>⚠</span>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: theme.red }}>{overdueCount} Overdue</div>
            <div style={{ fontSize: 11, color: theme.text3, marginTop: 2 }}>Tasks past their due date</div>
          </div>
        </div>
      )}
    </div>
  );
}
