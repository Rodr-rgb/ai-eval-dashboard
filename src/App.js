import { useState } from "react";

function App() {
  const [result, setResult] = useState(null);

  const runEvaluation = async () => {
    const res = await fetch("http://localhost:8000/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: "Explain AI",
        response: "AI is artificial intelligence used in systems"
      })
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>AI Evaluation Dashboard</h1>

      <button onClick={runEvaluation}>
        Run Evaluation
      </button>

      {result && (
        <pre>{JSON.stringify(result, null, 2)}</pre>
      )}
    </div>
  );
}

export default App;