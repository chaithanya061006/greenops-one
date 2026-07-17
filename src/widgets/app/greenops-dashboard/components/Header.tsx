"use client";

export default function Header() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        marginBottom: "40px",
      }}
    >
      <div>
        <h1
          style={{
            fontSize: "58px",
            color: "#4ADE80",
            margin: 0,
            fontWeight: 800,
          }}
        >
          🌍 GreenOps One
        </h1>

        <div
          style={{
            fontSize: "24px",
            color: "#CBD5E1",
            marginTop: "12px",
          }}
        >
          Autonomous Sustainability Operating System
        </div>

        <div
          style={{
            color: "#64748B",
            marginTop: "12px",
            fontSize: "18px",
          }}
        >
          Powered by MCP Orchestration
        </div>
      </div>

      <div
        style={{
          background: "#0F172A",
          border: "1px solid #22C55E",
          borderRadius: "18px",
          padding: "22px",
          minWidth: "260px",
          textAlign: "center",
        }}
      >
        <div style={{ color: "#94A3B8" }}>
          Mission Status
        </div>

        <div
          style={{
            color: "#22C55E",
            fontSize: "34px",
            fontWeight: 800,
            marginTop: "10px",
          }}
        >
          READY
        </div>

        <div
          style={{
            color: "#64748B",
            marginTop: "8px",
          }}
        >
          Waiting for Optimization
        </div>
      </div>
    </div>
  );
}