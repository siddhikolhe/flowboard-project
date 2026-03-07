export const COLUMNS = [
  { id: "backlog",      label: "Backlog",      color: "#8888aa" },
  { id: "todo",         label: "To Do",        color: "#38bdf8" },
  { id: "in-progress",  label: "In Progress",  color: "#fbbf24" },
  { id: "review",       label: "Review",       color: "#f472b6" },
  { id: "done",         label: "Done",         color: "#4ade80" },
];

export const LABELS = ["feature","bug","design","research","infra","docs","ux","perf"];

export const LABEL_COLORS = {
  feature:  "#7c6af7",
  bug:      "#f87171",
  design:   "#f472b6",
  research: "#38bdf8",
  infra:    "#fbbf24",
  docs:     "#9090b0",
  ux:       "#4ade80",
  perf:     "#fb923c",
};

export const ASSIGNEES = ["AL","MK","JR","SC","DB","PW"];
export const ASSIGNEE_COLORS = ["#7c6af7","#f472b6","#38bdf8","#4ade80","#fbbf24","#fb923c"];

export const PRIORITY_CONFIG = {
  critical: { label:"Critical", color:"#f87171", dot:"#ff4444" },
  high:     { label:"High",     color:"#fbbf24", dot:"#f59e0b" },
  medium:   { label:"Medium",   color:"#a594f9", dot:"#7c6af7" },
  low:      { label:"Low",      color:"#9090b0", dot:"#55556a" },
};
