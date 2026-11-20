import React from "react";
import ReactDOM from "react-dom/client";
import { DemoPage } from "./components/DemoPage";
import "./styles/globals.css";

const projectName = import.meta.env.VITE_PROJECT_NAME || "Hackathon Project";
const track = import.meta.env.VITE_TRACK || undefined;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DemoPage projectName={projectName} track={track} />
  </React.StrictMode>
);