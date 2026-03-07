import { useState } from "react";
import { useTheme } from "../../store/ThemeContext";
import { Spinner } from "../UI";
import { PriorityBadge } from "../UI";
import { COLUMNS, LABELS, LABEL_COLORS, ASSIGNEES, ASSIGNEE_COLORS, PRIORITY_CONFIG } from "../../constants";
import { genId } from "../../utils";

export default function TaskModal({ task, onSave, onClose, aiAnalyzing, onAIAnalyze, onAIBreakdown }) {
  const { theme } = useTheme();
  const [form, setForm] = useState(task || {
    title: "", desc: "", column: "todo", priority: "medium", labels: [], assignees: [], effort: 3, due: "",
  });
  const [subtasks, setSubtasks] = useState(task?.subtasks || []);
  const [loadingSubtasks, setLoadingSubtasks] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleLabel = (l) => set("labels", form.labels?.includes(l) ? form.labels.filter(x => x !== l) : [...(form.labels || []), l]);
  const toggleAssignee = (a) => set("assignees", form.assignees?.includes(a) ? form.assignees.filter(x => x !== a) : [...(form.assignees || []), a]);

  const handleBreakdown = async () => {
    if (!form.title) return;
    setLoadingSubtasks(true);
    try {
      const subs = await onAIBreakdown(form);
      setSubtasks(subs);
    } catch { /* handled in hook */ }
    setLoadingSubtasks(false);
  };

  const inputStyle = { width: "100%", padding: "10px 12px", fontSize: 13 };

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: theme.name === "dark" ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20, backdropFilter: "blur(6px)",
      }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: theme.modalBg,
          border: `1px solid ${theme.border2}`,
          borderRadius: theme.radius,
          width: "100%", maxWidth: 560, maxHeight: "90vh",
          overflow: "auto", padding: 28,
          animation: "fadeIn 0.2s ease",
          boxShadow: theme.shadowModal,
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: theme.text }}>{task?.id ? "Edit Task" : "New Task"}</h2>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => onAIAnalyze(form, (result) => setForm(f => ({ ...f, ...result })))}
              disabled={!form.title || aiAnalyzing}
              style={{
                background: `${theme.accent}18`, border: `1px solid ${theme.accent}40`,
                borderRadius: theme.radiusSm, padding: "6px 12px",
                color: theme.accent2, fontSize: 12,
                display: "flex", alignItems: "center", gap: 6,
                opacity: (!form.title || aiAnalyzing) ? 0.5 : 1,
              }}
            >
              {aiAnalyzing ? <><Spinner size={12} /> Analyzing…</> : <>✨ AI Analyze</>}
            </button>
            <button onClick={onClose} style={{
              background: theme.surface3, border: "none",
              borderRadius: theme.radiusSm, width: 32, height: 32,
              color: theme.text2, fontSize: 18,
            }}>×</button>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: theme.text2, display: "block", marginBottom: 6 }}>Title *</label>
            <input value={form.title} onChange={e => set("title", e.target.value)}
              placeholder="Task title…" style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: theme.text2, display: "block", marginBottom: 6 }}>Description</label>
            <textarea value={form.desc} onChange={e => set("desc", e.target.value)}
              placeholder="What needs to be done?" rows={3}
              style={{ ...inputStyle, resize: "vertical" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, color: theme.text2, display: "block", marginBottom: 6 }}>Status</label>
              <select value={form.column} onChange={e => set("column", e.target.value)} style={{ width: "100%", padding: "8px 10px", fontSize: 13 }}>
                {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: theme.text2, display: "block", marginBottom: 6 }}>Priority</label>
              <select value={form.priority} onChange={e => set("priority", e.target.value)} style={{ width: "100%", padding: "8px 10px", fontSize: 13 }}>
                {Object.entries(PRIORITY_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, color: theme.text2, display: "block", marginBottom: 6 }}>Effort (pts)</label>
              <input type="number" min={1} max={13} value={form.effort}
                onChange={e => set("effort", +e.target.value)} style={{ width: "100%", padding: "8px 10px", fontSize: 13 }} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: theme.text2, display: "block", marginBottom: 6 }}>Due Date</label>
              <input type="date" value={form.due}
                onChange={e => set("due", e.target.value)} style={{ width: "100%", padding: "8px 10px", fontSize: 13 }} />
            </div>
          </div>

          {/* Labels */}
          <div>
            <label style={{ fontSize: 12, color: theme.text2, display: "block", marginBottom: 8 }}>Labels</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {LABELS.map(l => {
                const color = LABEL_COLORS[l];
                const active = form.labels?.includes(l);
                return (
                  <button key={l} onClick={() => toggleLabel(l)} style={{
                    padding: "4px 10px", borderRadius: 100, fontSize: 11, fontWeight: 600,
                    border: `1px solid ${active ? color + "80" : theme.border2}`,
                    background: active ? color + "20" : "transparent",
                    color: active ? color : theme.text3,
                    textTransform: "uppercase", letterSpacing: "0.04em",
                  }}>{l}</button>
                );
              })}
            </div>
          </div>

          {/* Assignees */}
          <div>
            <label style={{ fontSize: 12, color: theme.text2, display: "block", marginBottom: 8 }}>Assignees</label>
            <div style={{ display: "flex", gap: 8 }}>
              {ASSIGNEES.map(a => {
                const sel = form.assignees?.includes(a);
                const color = ASSIGNEE_COLORS[ASSIGNEES.indexOf(a)];
                return (
                  <button key={a} onClick={() => toggleAssignee(a)} style={{
                    width: 34, height: 34, borderRadius: "50%",
                    border: `2px solid ${sel ? color : color + "40"}`,
                    background: sel ? color + "30" : "transparent",
                    color: sel ? color : color + "70",
                    fontSize: 10, fontWeight: 700, fontFamily: "'JetBrains Mono',monospace",
                    transition: "all 0.15s",
                  }}>{a}</button>
                );
              })}
            </div>
          </div>

          {/* Subtasks */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <label style={{ fontSize: 12, color: theme.text2 }}>Subtasks ({subtasks.length})</label>
              <button onClick={handleBreakdown} disabled={!form.title || loadingSubtasks} style={{
                background: "none", border: `1px solid ${theme.border2}`,
                borderRadius: 6, padding: "4px 10px", fontSize: 11, color: theme.text2,
                display: "flex", alignItems: "center", gap: 6,
                opacity: (!form.title || loadingSubtasks) ? 0.5 : 1,
              }}>
                {loadingSubtasks ? <><Spinner size={10} />Breaking down…</> : <>✦ AI Breakdown</>}
              </button>
            </div>
            {subtasks.map((s, i) => (
              <div key={s.id || i} style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "6px 0", borderBottom: `1px solid ${theme.border}`,
              }}>
                <input type="checkbox" checked={s.done} onChange={() => {
                  const n = [...subtasks]; n[i] = { ...n[i], done: !n[i].done }; setSubtasks(n);
                }} style={{ accentColor: theme.accent }} />
                <span style={{
                  flex: 1, fontSize: 12, color: s.done ? theme.text3 : theme.text,
                  textDecoration: s.done ? "line-through" : "none",
                }}>{s.title}</span>
                <span style={{ fontSize: 11, color: theme.text3, fontFamily: "'JetBrains Mono',monospace" }}>{s.effort}pt</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 24, paddingTop: 20, borderTop: `1px solid ${theme.border}` }}>
          <button onClick={onClose} style={{
            background: theme.surface2, border: `1px solid ${theme.border2}`,
            borderRadius: theme.radiusSm, padding: "8px 20px", color: theme.text2, fontSize: 13,
          }}>Cancel</button>
          <button onClick={() => onSave({ ...form, subtasks })} disabled={!form.title} style={{
            background: theme.accent, border: "none",
            borderRadius: theme.radiusSm, padding: "8px 24px",
            color: "#fff", fontSize: 13, fontWeight: 600,
            opacity: !form.title ? 0.5 : 1, boxShadow: theme.glowAccent,
          }}>Save Task</button>
        </div>
      </div>
    </div>
  );
}
