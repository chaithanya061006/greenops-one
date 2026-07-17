"use client";

import { useState } from "react";

import Header from "./Header";
import RunButton from "./RunButton";
import ControlPanel from "./ControlPanel";
import Pipeline from "./Pipeline";
import DecisionEngine from "./DecisionEngine";
import LiveTasks from "./LiveTasks";
import SustainabilityReport from "./SustainabilityReport";
import Comparison from "./Comparison";
import ImpactCards from "./ImpactCards";
import OptimizationResult from "./OptimizationResult";
import ImpactReport from "./ImpactReport";
import Footer from "./Footer";

const MCP_TOOLS = [
  "Weather Intelligence",
  "Energy Optimizer",
  "Carbon Analyzer",
  "Water Intelligence",
  "GPU Scheduler",
  "Battery Optimizer",
  "Forecast Engine",
  "Maintenance AI",
  "ESG Compliance",
  "AI Decision Engine",
];

export default function MissionControl() {

  const [running, setRunning] = useState(false);

  const [missionStatus, setMissionStatus] =
    useState("System Ready");
  const [currentTool, setCurrentTool] = useState(-1);

const [completedTools, setCompletedTools] = useState<number[]>([]);

  async function runOptimization() {
    console.log("BUTTON CLICKED");

  if (running) return;

  setRunning(true);

  setCompletedTools([]);

  setCurrentTool(-1);

  setMissionStatus("Initializing Autonomous Optimization...");

  for (let i = 0; i < MCP_TOOLS.length; i++) {

    setCurrentTool(i);

    setMissionStatus(`Running ${MCP_TOOLS[i]}...`);

    await new Promise(resolve =>
      setTimeout(resolve, 1000)
    );

    setCompletedTools(prev => [...prev, i]);

  }

  setCurrentTool(-1);

  setMissionStatus("Optimization Complete");

  setRunning(false);

}
  return (

    <div
      style={{
        background: "#07131F",
        minHeight: "100vh",
        padding: "40px",
        color: "white",
        overflow: "auto",
        fontFamily: "Segoe UI"
      }}
    >

      {/* Header */}

      <Header />

      {/* Mission Status + Run Button */}
      

      <div
        style={{
          marginTop: "40px",
          marginBottom: "40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px"
        }}
      >

        <div>

          <h2
            style={{
              color: "#4ADE80",
              marginBottom: "10px"
            }}
          >
            Mission Status
          </h2>

          <p
            style={{
              fontSize: "18px",
              color: "#CBD5E1"
            }}
          >
            {missionStatus}
          </p>

        </div>

        <RunButton
          running={running}
          onRun={runOptimization}
        />

      </div>

      {/* Executive Control Panel */}

      <ControlPanel />

     <div style={{ color: "white", marginTop: 30 }}>
  Current Tool: {currentTool}
  <br />
  Completed: {completedTools.join(", ")}
</div>

<Pipeline
  tools={MCP_TOOLS}
  currentTool={currentTool}
  completedTools={completedTools}
/>

<DecisionEngine />

<LiveTasks />

<SustainabilityReport />

<Comparison />
 <ImpactCards />
<OptimizationResult />
<ImpactReport />
<Footer />

    </div>

  );

}