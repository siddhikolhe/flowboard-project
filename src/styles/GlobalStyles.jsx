export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      html, body {
        height: 100%;
        font-family: 'Syne', sans-serif;
        transition: background 0.3s ease, color 0.3s ease;
      }

      /* ── Scrollbar ─────────────────────── */
      ::-webkit-scrollbar { width: 4px; height: 4px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: var(--scroll-thumb); border-radius: 2px; }

      /* ── Animations ────────────────────── */
      @keyframes fadeIn    { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
      @keyframes slideIn   { from { opacity:0; transform:translateX(-12px); } to { opacity:1; transform:translateX(0); } }
      @keyframes spin      { to { transform: rotate(360deg); } }
      @keyframes glow-pulse { 0%,100% { box-shadow:0 0 20px rgba(124,106,247,0.2); } 50% { box-shadow:0 0 40px rgba(124,106,247,0.5); } }
      @keyframes card-drop { 0% { opacity:0; transform:scale(0.95) translateY(-10px); } 100% { opacity:1; transform:scale(1) translateY(0); } }
      @keyframes toast-in  { from { opacity:0; transform:translateX(100%); } to { opacity:1; transform:translateX(0); } }
      @keyframes theme-switch { 0% { opacity:0.7; } 100% { opacity:1; } }

      .card-new  { animation: card-drop 0.25s cubic-bezier(0.34,1.56,0.64,1) forwards; }
      .fade-in   { animation: fadeIn 0.3s ease forwards; }
      .slide-in  { animation: slideIn 0.2s ease forwards; }

      /* ── Inputs ────────────────────────── */
      input, textarea, select {
        font-family: 'Syne', sans-serif;
        background: var(--input-bg);
        border: 1px solid var(--border2);
        color: var(--text);
        border-radius: var(--radius-sm);
        outline: none;
        transition: border-color 0.2s, box-shadow 0.2s, background 0.3s;
      }
      input:focus, textarea:focus {
        border-color: var(--accent);
        box-shadow: 0 0 0 3px rgba(124,106,247,0.15);
      }
      select { cursor: pointer; }
      button { cursor: pointer; font-family: 'Syne', sans-serif; }

      /* ── Drag ──────────────────────────── */
      .drag-over {
        background: var(--drag-over) !important;
        border: 2px dashed var(--drag-over-border) !important;
      }

      /* ── Theme transition ──────────────── */
      [data-theme] * {
        transition: background 0.25s ease, border-color 0.25s ease, color 0.15s ease, box-shadow 0.25s ease;
      }
    `}</style>
  );
}
