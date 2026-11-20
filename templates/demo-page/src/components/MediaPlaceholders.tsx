import React from "react";

export function MediaPlaceholders() {
  const placeholders = [
    { title: "Demo Video", type: "video", hint: "2-3 min walkthrough" },
    { title: "Screenshots", type: "image", hint: "Key screens, mobile + desktop" },
    { title: "Architecture Diagram", type: "image", hint: "System overview" },
    { title: "Slide Deck", type: "link", hint: "Pitch slides (PDF)" },
  ];

  return (
    <div className="card">
      <h2>Media Placeholders</h2>
      <p className="sample-data">Replace these with your actual assets before submission.</p>
      <div className="media-grid">
        {placeholders.map((item) => (
          <div key={item.title} className="media-placeholder sample-data">
            <div className="media-icon">{item.type === "video" ? "▶" : item.type === "image" ? "🖼" : "🔗"}</div>
            <span className="media-title">{item.title}</span>
            <span className="media-hint">{item.hint}</span>
          </div>
        ))}
      </div>
    </div>
  );
}