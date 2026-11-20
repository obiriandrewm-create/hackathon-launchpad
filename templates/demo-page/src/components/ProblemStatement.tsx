import React from "react";

export function ProblemStatement() {
  return (
    <div className="card">
      <h2>Problem Statement</h2>
      <p className="sample-data">[Describe the problem you're solving in 2-3 sentences]</p>
      <div className="problem-details">
        <h3>Why this matters</h3>
        <ul>
          <li className="sample-data">[Impact point 1]</li>
          <li className="sample-data">[Impact point 2]</li>
          <li className="sample-data">[Impact point 3]</li>
        </ul>
        <h3>Target users</h3>
        <p className="sample-data">[Who experiences this problem?]</p>
      </div>
    </div>
  );
}