import { useState } from "react";
import { useTheme } from "../../store/ThemeContext";
import { Avatar, PriorityBadge, LabelChip } from "../UI";
import { fmtDate, isOverdue } from "../../utils";
import { PRIORITY_CONFIG } from "../../constants";

export default function TaskCard({ task, onEdit, onDelete, onDragStart, onDragEnd, isNew }) {
  const [hovered, setHovered] = useState(false);
  const { theme } = useTheme();
  const overdue = isOverdue(task.due);

  return (
    <div
      draggable
      onDragStart={(e) => { e.dataTransfer.effectAllowed = "move"; onDragStart(task.id); }}
      onDragEnd={onDragEnd}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={isNew ? "card-new" : ""}
      style={{
        background: hovered ? theme.surface2 : theme.surface,
        border: `1px solid ${hovered ? theme.border2 : theme.border}`,
        borderRadius: theme.radius,
        padding: "14px",
        cursor: "grab",
        transform: hovered ? "translateY(-1px)" : "none",
        boxShadow: hovered ? theme.shadowCard : "none",
        position: "relative",
        userSelect: "none",
      }}
    >
      {/* Priority accent top bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 2,
        borderRadius: `${theme.radius} ${theme.radius} 0 0`,
        background: PRIORITY_CONFIG[task.priority]?.dot || theme.accent,
        opacity: task.priority === "critical" ? 1 : 0.5,
      }} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
        <div style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.4, color: theme.text, flex: 1 }}>
          {task.title}
        </div>
        {hovered && (
          <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
            <button onClick={() => onEdit(task)} style={{
              background: theme.surface3, border: "none", borderRadius: 6,
              width: 26, height: 26, color: theme.text2, fontSize: 12,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>✎</button>
            <button onClick={() => onDelete(task.id)} style={{
              background: "rgba(248,113,113,0.12)", border: "none", borderRadius: 6,
              width: 26, height: 26, color: theme.red, fontSize: 14,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>×</button>
          </div>
        )}
      </div>

      {task.desc && (
        <div style={{
          fontSize: 12, color: theme.text3, marginBottom: 10, lineHeight: 1.5,
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
        }}>{task.desc}</div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 10 }}>
        <PriorityBadge priority={task.priority} />
        {task.labels?.map(l => <LabelChip key={l} label={l} />)}
      </div>

      {task.subtasks?.length > 0 && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: theme.text3, marginBottom: 4 }}>
            {task.subtasks.filter(s => s.done).length}/{task.subtasks.length} subtasks
          </div>
          <div style={{ background: theme.surface3, borderRadius: 3, height: 3, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 3, background: theme.accent,
              width: `${(task.subtasks.filter(s => s.done).length / task.subtasks.length) * 100}%`,
              transition: "width 0.3s ease",
            }} />
          </div>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex" }}>
          {task.assignees?.slice(0, 3).map((a, i) => (
            <div key={a} style={{ marginLeft: i > 0 ? -6 : 0, zIndex: 3 - i }}>
              <Avatar name={a} size={20} />
            </div>
          ))}
          {task.assignees?.length > 3 && (
            <div style={{
              width: 20, height: 20, borderRadius: "50%", background: theme.surface3,
              fontSize: 9, display: "flex", alignItems: "center", justifyContent: "center",
              color: theme.text2, marginLeft: -6, fontFamily: "'JetBrains Mono',monospace",
            }}>+{task.assignees.length - 3}</div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {task.effort && (
            <span style={{ fontSize: 11, color: theme.text3, fontFamily: "'JetBrains Mono',monospace" }}>
              {task.effort}pts
            </span>
          )}
          {task.due && (
            <span style={{
              fontSize: 11,
              color: overdue ? theme.red : theme.text3,
              fontFamily: "'JetBrains Mono',monospace",
              background: overdue ? `${theme.red}10` : "transparent",
              padding: overdue ? "2px 5px" : "0", borderRadius: 4,
            }}>
              {overdue ? "⚠ " : ""}{fmtDate(task.due)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
