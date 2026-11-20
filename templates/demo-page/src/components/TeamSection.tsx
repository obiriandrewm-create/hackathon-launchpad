import React from "react";

const TEAM_MEMBERS = [
  { name: "Your Name", role: "Builder", github: "https://github.com/yourname" },
  { name: "Teammate", role: "Designer", github: "https://github.com/teammate" },
];

export function TeamSection() {
  return (
    <div className="card">
      <h2>Team</h2>
      <div className="team-grid">
        {TEAM_MEMBERS.map((member) => (
          <div key={member.name} className="team-member sample-data">
            <div className="member-avatar">{member.name.charAt(0)}</div>
            <div className="member-info">
              <span className="member-name">{member.name}</span>
              <span className="member-role">{member.role}</span>
            </div>
            <a href={member.github} target="_blank" rel="noopener noreferrer" className="member-github">
              GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}