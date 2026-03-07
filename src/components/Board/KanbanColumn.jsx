import { useTheme } from "../../store/ThemeContext";
import TaskCard from "../Task/TaskCard";

export default function KanbanColumn({ col, tasks, onDrop, onAddTask, onEdit, onDelete, dragOverCol, setDragOverCol, onDragStart, onDragEnd, newTaskId }) {
  const { theme } = useTheme();
  const isOver = dragOverCol === col.id;

  const handleDragOver = (e) => { e.preventDefault(); setDragOverCol(col.id); };
  const handleDrop = (e) => { e.preventDefault(); onDrop(col.id); setDragOverCol(null); };
  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setDragOverCol(null);
  };

  return (
    <div style={{ width: 260, flexShrink: 0, display: "flex", flexDirection: "column" }}>
      {/* Column header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 4px 12px" }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: col.color, flexShrink: 0 }} />
        <span style={{ fontWeight: 700, fontSize: 13, letterSpacing: "0.04em", flex: 1, color: theme.text }}>
          {col.label}
        </span>
        <span style={{
          background: theme.surface2, border: `1px solid ${theme.border}`,
          borderRadius: 100, padding: "1px 8px", fontSize: 11,
          color: theme.text3, fontFamily: "'JetBrains Mono',monospace", fontWeight: 500,
        }}>{tasks.length}</span>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onDragLeave={handleDragLeave}
        className={isOver ? "drag-over" : ""}
        style={{
          flex: 1, minHeight: 80, borderRadius: theme.radius,
          border: "2px dashed transparent",
          display: "flex", flexDirection: "column", gap: 8, padding: 4,
        }}
      >
        {tasks.map(t => (
          <TaskCard
            key={t.id}
            task={t}
            onEdit={onEdit}
            onDelete={onDelete}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            isNew={t.id === newTaskId}
          />
        ))}
        {isOver && tasks.length === 0 && (
          <div style={{
            height: 80, borderRadius: theme.radiusSm,
            background: `${theme.accent}08`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: theme.accent, fontSize: 12,
          }}>Drop here</div>
        )}
      </div>

      <button
        onClick={() => onAddTask(col.id)}
        style={{
          marginTop: 8, background: "none",
          border: `1px dashed ${theme.border2}`,
          borderRadius: theme.radius, padding: "8px",
          color: theme.text3, fontSize: 12,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          width: "100%",
        }}
        onMouseEnter={e => { e.currentTarget.style.color = theme.text; e.currentTarget.style.borderColor = theme.accent; }}
        onMouseLeave={e => { e.currentTarget.style.color = theme.text3; e.currentTarget.style.borderColor = theme.border2; }}
      >
        + Add task
      </button>
    </div>
  );
}
