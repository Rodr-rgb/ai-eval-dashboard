import { useState } from "react";
import { evaluate } from "../services/api";

export default function Evaluator() {
  const [result, setResult] = useState(null);

  const runEvaluation = async () => {
    const data = await evaluate(
      "Explain AI",
      "AI is artificial intelligence."
    );

    setResult(data);
  };

  return (
    <div>
      <button onClick={runEvaluation}>
        Run Evaluation
      </button>

      {result && (
        <pre>{JSON.stringify(result, null, 2)}</pre>
      )}
    </div>
  );
}