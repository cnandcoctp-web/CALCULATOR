import { useState } from "react";
import { PILOT, dimensionToString, evaluateToString, validateEquation } from "@scihub/core";

// Phase 0 shell: proves the web app consumes @scihub/core. The real UI is built in later phases (docs/ROADMAP.md).
export default function App() {
  const [expr, setExpr] = useState("sin(30)+2^3");
  let out = "";
  try {
    out = evaluateToString(expr, { angleMode: "deg" });
  } catch (e) {
    out = e instanceof Error ? e.message : "Error";
  }
  return (
    <main style={{ fontFamily: "system-ui", maxWidth: 640, margin: "0 auto", padding: 16 }}>
      <h1>SciHub</h1>
      <input value={expr} onChange={(e) => setExpr(e.target.value)} style={{ width: "100%", padding: 8, fontSize: 18 }} aria-label="Expression" />
      <p>= {out}</p>
      <h2>Pilot equations</h2>
      <ul>
        {PILOT.map((e) => (
          <li key={e.id}>
            {e.name}: {e.formula} → {dimensionToString(e.output.dim)} {validateEquation(e).length === 0 ? "✓ dimensions consistent" : "✗ check failed"}
          </li>
        ))}
      </ul>
    </main>
  );
}
