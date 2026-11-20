import React, { useState, useEffect, useCallback } from "react";
import { ProblemStatement } from "./ProblemStatement";
import { StackShowcase } from "./StackShowcase";
import { TeamSection } from "./TeamSection";
import { JudgingChecklist } from "./JudgingChecklist";
import { MediaPlaceholders } from "./MediaPlaceholders";

interface PresentationModeProps {
  projectName: string;
  track?: string;
  onExit: () => void;
}

const SLIDES = [
  { id: "title", title: "Title", component: null },
  { id: "problem", title: "Problem", component: ProblemStatement },
  { id: "stack", title: "Tech Stack", component: StackShowcase },
  { id: "team", title: "Team", component: TeamSection },
  { id: "judging", title: "Judging", component: JudgingChecklist },
  { id: "media", title: "Media", component: MediaPlaceholders },
];

export function PresentationMode({ projectName, track, onExit }: PresentationModeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, SLIDES.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowRight":
        case " ":
          e.preventDefault();
          nextSlide();
          break;
        case "ArrowLeft":
          e.preventDefault();
          prevSlide();
          break;
        case "Escape":
          onExit();
          break;
        case "Home":
          e.preventDefault();
          setCurrentSlide(0);
          break;
        case "End":
          e.preventDefault();
          setCurrentSlide(SLIDES.length - 1);
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, onExit]);

  const SlideComponent = SLIDES[currentSlide].component;

  return (
    <div className="presentation-mode" role="application" aria-label="Presentation mode">
      <div className="presentation-slide" aria-hidden={currentSlide !== 0}>
        {currentSlide === 0 ? (
          <div className="title-slide">
            <h1>{projectName}</h1>
            <p>Hackathon Project</p>
            {track && <span className="track-badge">Track: {track}</span>}
            <p className="hint">Press <kbd>→</kbd> or <kbd>Space</kbd> to begin</p>
          </div>
        ) : (
          <div className="content-slide">
            <header className="slide-header">
              <h2>{SLIDES[currentSlide].title}</h2>
              <div className="slide-counter">
                {currentSlide} / {SLIDES.length - 1}
              </div>
            </header>
            {SlideComponent && <SlideComponent track={track} />}
          </div>
        )}
      </div>

      <nav className="presentation-nav" aria-label="Presentation navigation">
        <button onClick={prevSlide} disabled={currentSlide === 0} aria-label="Previous slide">
          ←
        </button>
        <div className="slide-dots" role="tablist">
          {SLIDES.slice(1).map((slide, i) => (
            <button
              key={slide.id}
              role="tab"
              aria-selected={i === currentSlide - 1}
              aria-label={`Go to ${slide.title}`}
              onClick={() => setCurrentSlide(i + 1)}
              className={i === currentSlide - 1 ? "active" : ""}
            />
          ))}
        </div>
        <button onClick={nextSlide} disabled={currentSlide === SLIDES.length - 1} aria-label="Next slide">
          →
        </button>
      </nav>

      <div className="presentation-controls">
        <button onClick={onExit} className="exit-btn">
          Exit (Esc)
        </button>
        <label className="reduced-motion-toggle">
          <input
            type="checkbox"
            checked={reducedMotion}
            onChange={(e) => setReducedMotion(e.target.checked)}
          />
          Reduced motion
        </label>
      </div>
    </div>
  );
}