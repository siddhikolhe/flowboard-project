import { createContext, useContext, useReducer, useCallback } from "react";

const BoardContext = createContext(null);

const genId = () => "t" + Math.random().toString(36).slice(2, 9);

const INITIAL_TASKS = [
  { id:"t1", title:"Redesign onboarding flow", desc:"Full UX overhaul for new user experience with A/B testing.", column:"todo", priority:"high", labels:["ux","design"], assignees:["AL","MK"], effort:8, due:"2025-03-15", created: Date.now()-86400000*3 },
  { id:"t2", title:"Fix authentication bug", desc:"OAuth token refresh fails silently in Safari mobile.", column:"in-progress", priority:"critical", labels:["bug"], assignees:["JR"], effort:3, due:"2025-03-08", created: Date.now()-86400000*1 },
  { id:"t3", title:"Performance audit", desc:"Run Lighthouse on all pages and create remediation plan.", column:"backlog", priority:"medium", labels:["perf","research"], assignees:["SC"], effort:5, due:"2025-03-22", created: Date.now()-86400000*5 },
  { id:"t4", title:"API documentation", desc:"Write OpenAPI spec for v3 endpoints with examples.", column:"review", priority:"low", labels:["docs"], assignees:["DB"], effort:4, due:"2025-03-12", created: Date.now()-86400000*2 },
  { id:"t5", title:"CI/CD pipeline upgrade", desc:"Migrate to GitHub Actions, add integration test stage.", column:"done", priority:"high", labels:["infra"], assignees:["PW","JR"], effort:6, due:"2025-03-05", created: Date.now()-86400000*7 },
  { id:"t6", title:"Dark mode theming", desc:"Implement system-level dark/light preference detection.", column:"todo", priority:"medium", labels:["design","feature"], assignees:["AL"], effort:4, due:"2025-03-18", created: Date.now()-86400000*2 },
  { id:"t7", title:"Database query optimization", desc:"Slow N+1 queries identified in production traces.", column:"backlog", priority:"high", labels:["perf","bug"], assignees:["SC","DB"], effort:7, due:"2025-03-25", created: Date.now()-86400000*4 },
  { id:"t8", title:"User analytics dashboard", desc:"Integrate Posthog events, build retention funnel view.", column:"in-progress", priority:"medium", labels:["feature","research"], assignees:["MK"], effort:9, due:"2025-03-20", created: Date.now()-86400000*1 },
];

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TASK": {
      const newTask = { ...action.task, id: genId(), created: Date.now() };
      return { ...state, tasks: [...state.tasks, newTask], newTaskId: newTask.id };
    }
    case "UPDATE_TASK":
      return { ...state, tasks: state.tasks.map(t => t.id === action.task.id ? action.task : t) };
    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.id) };
    case "MOVE_TASK":
      return { ...state, tasks: state.tasks.map(t => t.id === action.id ? { ...t, column: action.column } : t) };
    case "CLEAR_NEW_TASK_ID":
      return { ...state, newTaskId: null };
    case "SET_DRAG":
      return { ...state, dragTaskId: action.id };
    case "CLEAR_DRAG":
      return { ...state, dragTaskId: null };
    default:
      return state;
  }
}

export function BoardProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, {
    tasks: INITIAL_TASKS,
    newTaskId: null,
    dragTaskId: null,
  });

  const addTask = useCallback((task) => {
    dispatch({ type: "ADD_TASK", task });
    setTimeout(() => dispatch({ type: "CLEAR_NEW_TASK_ID" }), 600);
  }, []);

  const updateTask = useCallback((task) => dispatch({ type: "UPDATE_TASK", task }), []);
  const deleteTask = useCallback((id) => dispatch({ type: "DELETE_TASK", id }), []);
  const moveTask = useCallback((id, column) => dispatch({ type: "MOVE_TASK", id, column }), []);
  const setDrag = useCallback((id) => dispatch({ type: "SET_DRAG", id }), []);
  const clearDrag = useCallback(() => dispatch({ type: "CLEAR_DRAG" }), []);

  return (
    <BoardContext.Provider value={{ ...state, addTask, updateTask, deleteTask, moveTask, setDrag, clearDrag }}>
      {children}
    </BoardContext.Provider>
  );
}

export const useBoard = () => useContext(BoardContext);
