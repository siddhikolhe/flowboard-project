import { useState } from "react";
import { useTheme } from "./store/ThemeContext";
import { useBoard } from "./store/BoardContext";
import { useToast } from "./hooks/useToast";
import { useAI } from "./hooks/useAI";
import GlobalStyles from "./styles/GlobalStyles";
import Header from "./components/Board/Header";
import KanbanColumn from "./components/Board/KanbanColumn";
import AISuggestionsBanner from "./components/Board/AISuggestionsBanner";
import InsightsPanel from "./components/Insights/InsightsPanel";
import TaskModal from "./components/Task/TaskModal";
import { Toast } from "./components/UI";
import { COLUMNS } from "./constants";
import { genId } from "./utils";

export default function App() {
  const { theme } = useTheme();
  const { tasks, newTaskId, dragTaskId, addTask, updateTask, deleteTask, moveTask, setDrag, clearDrag } = useBoard();
  const { toasts, toast, removeToast } = useToast();
  const { aiAnalyzing, loadingSuggestions, aiSuggestions, analyze, breakdown, suggest, dismissSuggestion } = useAI({ onToast: toast });

  const [modal, setModal] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("all");

  // ── Handlers ─────────────────────────────────────────────────────
  const openAddModal = (column = "todo") => setModal({ title: "", desc: "", column, priority: "medium", labels: [], assignees: [], effort: 3, due: "" });
  const openEditModal = (task) => setModal(task);

  const saveTask = (form) => {
    if (form.id) { updateTask(form); toast("Task updated ✓"); }
    else { addTask(form); toast("Task created ✓"); }
    setModal(null);
  };

  const handleDelete = (id) => { deleteTask(id); toast("Task deleted"); };

  const handleDrop = (colId) => {
    if (!dragTaskId || !colId) return;
    moveTask(dragTaskId, colId);
    toast(`Moved to ${COLUMNS.find(c => c.id === colId)?.label}`);
    clearDrag();
  };

  const handleAISuggest = async () => {
    setShowSuggestions(true);
    await suggest(tasks);
  };

  const addSuggestedTask = (s) => {
    addTask({ ...s, column: "backlog", assignees: [] });
    dismissSuggestion(s.title);
    toast("Suggested task added to backlog ✓");
  };

  // ── Filter ───────────────────────────────────────────────────────
  const filtered = tasks.filter(t => {
    const q = search.toLowerCase();
    const matchSearch = !q || t.title.toLowerCase().includes(q) || t.desc?.toLowerCase().includes(q);
    const matchPri = filterPriority === "all" || t.priority === filterPriority;
    return matchSearch && matchPri;
  });

  const colTasks = (colId) => filtered.filter(t => t.column === colId);
  const doneTasks = tasks.filter(t => t.column === "done").length;

  // ── Render ───────────────────────────────────────────────────────
  return (
    <>
      <GlobalStyles />
      <div style={{ minHeight: "100vh", background: theme.bg, display: "flex", flexDirection: "column" }}>
        <Header
          search={search} setSearch={setSearch}
          filterPriority={filterPriority} setFilterPriority={setFilterPriority}
          totalTasks={tasks.length} doneTasks={doneTasks}
          loadingSuggestions={loadingSuggestions}
          onAISuggest={handleAISuggest}
          onNewTask={() => openAddModal()}
        />

        <AISuggestionsBanner
          show={showSuggestions}
          loading={loadingSuggestions}
          suggestions={aiSuggestions}
          onAdd={addSuggestedTask}
          onClose={() => setShowSuggestions(false)}
        />

        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          {/* Kanban board */}
          <div style={{ flex: 1, overflow: "auto", padding: "24px 28px" }}>
            <div style={{ display: "flex", gap: 16, minWidth: "max-content" }}>
              {COLUMNS.map(col => (
                <KanbanColumn
                  key={col.id}
                  col={col}
                  tasks={colTasks(col.id)}
                  onDrop={handleDrop}
                  onAddTask={openAddModal}
                  onEdit={openEditModal}
                  onDelete={handleDelete}
                  dragOverCol={dragOverCol}
                  setDragOverCol={setDragOverCol}
                  onDragStart={setDrag}
                  onDragEnd={clearDrag}
                  newTaskId={newTaskId}
                />
              ))}
            </div>
          </div>

          {/* Insights sidebar */}
          <div style={{ width: 300, flexShrink: 0, overflow: "auto", padding: "24px 24px 24px 0" }}>
            <InsightsPanel tasks={tasks} />
          </div>
        </div>
      </div>

      {modal && (
        <TaskModal
          task={modal}
          onSave={saveTask}
          onClose={() => setModal(null)}
          aiAnalyzing={aiAnalyzing}
          onAIAnalyze={analyze}
          onAIBreakdown={breakdown}
        />
      )}

      <Toast toasts={toasts} remove={removeToast} />
    </>
  );
}
