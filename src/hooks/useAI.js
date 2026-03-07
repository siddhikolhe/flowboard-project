import { useState, useCallback } from "react";
import { aiPrioritize, aiBreakdown, aiSuggest } from "../services/aiService";

export function useAI({ onToast }) {
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);

  const analyze = useCallback(async (task, onResult) => {
    if (!task.title) return;
    setAiAnalyzing(true);
    try {
      const result = await aiPrioritize(task);
      onResult(result);
      onToast(`AI set priority: ${result.priority} — ${result.reasoning}`);
    } catch {
      onToast("AI analysis failed. Check your API key.", "error");
    }
    setAiAnalyzing(false);
  }, [onToast]);

  const breakdown = useCallback(async (task) => {
    const result = await aiBreakdown(task);
    return result.map(s => ({ ...s, done: false, id: Math.random().toString(36).slice(2) }));
  }, []);

  const suggest = useCallback(async (tasks) => {
    setLoadingSuggestions(true);
    try {
      const suggestions = await aiSuggest(tasks);
      setAiSuggestions(suggestions);
    } catch {
      onToast("AI suggestions failed.", "error");
    }
    setLoadingSuggestions(false);
  }, [onToast]);

  const dismissSuggestion = useCallback((title) => {
    setAiSuggestions(ss => ss.filter(s => s.title !== title));
  }, []);

  return { aiAnalyzing, loadingSuggestions, aiSuggestions, analyze, breakdown, suggest, dismissSuggestion };
}
