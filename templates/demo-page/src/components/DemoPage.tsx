import React from "react";
import { ProblemStatement } from "./ProblemStatement";
import { StackShowcase } from "./StackShowcase";
import { TeamSection } from "./TeamSection";
import { JudgingChecklist } from "./JudgingChecklist";
import { MediaPlaceholders } from "./MediaPlaceholders";
import { PresentationMode } from "./PresentationMode";
import "./styles/globals.css";

export function DemoPage({ projectName, track }: { projectName: string; track?: string }) {
  const [isPresentationMode, setIsPresentationMode] = React.useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "p" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsPresentationMode(true);
      }
      if (e.key === "Escape") {
        setIsPresentationMode(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (isPresentationMode) {
    return <PresentationMode projectName={projectName} track={track} onExit={() => setIsPresentationMode(false)} />;
  }

  return (
    <div className="demo-page">
      <header className="demo-header">
        <div className="container">
          <h1 className="project-title">{projectName}</h1>
          <p className="project-tagline">Hackathon project built with <a href="https://github.com/obiriandrewm-create/hackathon-launchpad">Hackathon Launchpad</a></p>
          {track && <span className="track-badge">Track: {track}</span>}
        </div>
      </header>

      <main className="demo-main">
        <div className="container">
          <section className="demo-section">
            <ProblemStatement />
          </section>

          <section className="demo-section">
            <StackShowcase />
          </section>

          <section className="demo-section">
            <TeamSection />
          </section>

          <section className="demo-section">
            <JudgingChecklist track={track} />
          </section>

          <section className="demo-section">
            <MediaPlaceholders />
          </section>
        </div>
      </main>

      <footer className="demo-footer">
        <div className="container">
          <p>Built with ❤️ for hackathons. Press <kbd>Ctrl/Cmd</kbd>+<kbd>P</kbd> for presentation mode.</p>
          <p className="sample-notice">⚠️ Sample data shown — replace with your project details</p>
        </div>
      </footer>

      <div className="presentation-hint" role="status" aria-live="polite">
        Press <kbd>Ctrl/Cmd</kbd>+<kbd>P</kbd> for presentation mode
      </div>
    </div>
  );
}