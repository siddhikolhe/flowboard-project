const MODEL = "claude-sonnet-4-20250514";

async function callAI(messages, systemPrompt) {
  const resp = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { 
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ 
      model: MODEL, 
      max_tokens: 1000, 
      system: systemPrompt, 
      messages 
    }),
  });
  if (!resp.ok) throw new Error("API error: " + resp.status);
  const data = await resp.json();
  return data.content.map(b => b.text || "").join("");
}

function parseJSON(raw) {
  return JSON.parse(raw.replace(/```json|```/g, "").trim());
}

export async function aiPrioritize(task) {
  const sys = `You are a project management AI. Analyze a task and respond with ONLY valid JSON (no markdown).
Return: {"priority":"critical|high|medium|low","column":"backlog|todo|in-progress|review|done","labels":["label1"],"effort":1-10,"reasoning":"one sentence"}
Labels must be from: feature,bug,design,research,infra,docs,ux,perf`;
  const text = await callAI([{ role:"user", content:`Task: "${task.title}"\nDescription: "${task.desc||""}"` }], sys);
  return parseJSON(text);
}

export async function aiBreakdown(task) {
  const sys = `You are a project management AI. Break a task into 3-5 actionable subtasks. Respond with ONLY valid JSON array (no markdown).
Return: [{"title":"subtask title","effort":1-5}]`;
  const text = await callAI([{ role:"user", content:`Task: "${task.title}"\nDescription: "${task.desc||""}"` }], sys);
  return parseJSON(text);
}

export async function aiSuggest(existingTasks) {
  const sys = `You are a project management AI. Based on existing project tasks, suggest 3 missing tasks the team should consider. Respond with ONLY valid JSON (no markdown).
Return: [{"title":"...","desc":"...","priority":"critical|high|medium|low","labels":["label"],"effort":1-10}]
Labels from: feature,bug,design,research,infra,docs,ux,perf`;
  const titles = existingTasks.slice(0, 6).map(t => t.title).join(", ");
  const text = await callAI([{ role:"user", content:`Current tasks: ${titles}` }], sys);
  return parseJSON(text);
}


