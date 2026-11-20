import React from "react";

const CRITERIA = {
  innovation: { weight: 25, description: "Novel approach, creative use of tech" },
  design: { weight: 20, description: "UX/UI quality, accessibility, polish" },
  technical: { weight: 25, description: "Architecture, code quality, difficulty" },
  presentation: { weight: 15, description: "Demo clarity, pitch, storytelling" },
  impact: { weight: 15, description: "Real-world potential, scalability" },
};

export function JudgingChecklist({ track }: { track?: string }) {
  return (
    <div className="card">
      <h2>Judging Checklist {track ? `— ${track}` : ""}</h2>
      <p className="sample-data">Review these criteria before submitting. Each item maps to judge scoring.</p>
      <table className="criteria-table">
        <thead>
          <tr>
            <th>Criterion</th>
            <th>Weight</th>
            <th>What judges look for</th>
            <th>Self-check</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(CRITERIA).map(([key, value]) => (
            <tr key={key}>
              <td>{key.charAt(0).toUpperCase() + key.slice(1)}</td>
              <td>{value.weight}%</td>
              <td>{value.description}</td>
              <td>
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                </label>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}