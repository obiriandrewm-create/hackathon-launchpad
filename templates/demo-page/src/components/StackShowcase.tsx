import React from "react";

const STACK_ITEMS = [
  { name: "React 18", category: "Frontend", url: "https://react.dev" },
  { name: "TypeScript", category: "Language", url: "https://typescriptlang.org" },
  { name: "Vite", category: "Build", url: "https://vitejs.dev" },
  { name: "Vitest", category: "Testing", url: "https://vitest.dev" },
  { name: "ESLint", category: "Linting", url: "https://eslint.org" },
  { name: "Prettier", category: "Formatting", url: "https://prettier.io" },
];

export function StackShowcase() {
  return (
    <div className="card">
      <h2>Tech Stack</h2>
      <div className="stack-grid">
        {STACK_ITEMS.map((item) => (
          <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" className="stack-item">
            <span className="stack-name">{item.name}</span>
            <span className="stack-category">{item.category}</span>
          </a>
        ))}
      </div>
    </div>
  );
}