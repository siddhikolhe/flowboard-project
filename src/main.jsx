import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "./store/ThemeContext";
import { BoardProvider } from "./store/BoardContext";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <BoardProvider>
        <App />
      </BoardProvider>
    </ThemeProvider>
  </React.StrictMode>
);
