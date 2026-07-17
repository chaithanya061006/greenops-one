"use client";

export default function OptimizationResult() {

  return (

    <div
      style={{
        background: "#111827",
        borderRadius: 20,
        padding: 30,
        marginTop: 35,
      }}
    >

      <h2
        style={{
          color: "#4ADE80",
          marginBottom: 25,
        }}
      >
        🎯 AI Optimization Result
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: 20,
        }}
      >

        <div
          style={{
            background: "#07131F",
            borderRadius: 15,
            padding: 20,
          }}
        >
          <h3>Cooling Strategy</h3>
          <p>✅ Free Air Cooling Enabled</p>
        </div>

        <div
          style={{
            background: "#07131F",
            borderRadius: 15,
            padding: 20,
          }}
        >
          <h3>Energy Source</h3>
          <p>☀ Solar + Battery Priority</p>
        </div>

        <div
          style={{
            background: "#07131F",
            borderRadius: 15,
            padding: 20,
          }}
        >
          <h3>GPU Scheduling</h3>
          <p>⚡ Shifted to Off-Peak Hours</p>
        </div>

        <div
          style={{
            background: "#07131F",
            borderRadius: 15,
            padding: 20,
          }}
        >
          <h3>Maintenance</h3>
          <p>🟢 All Systems Healthy</p>
        </div>

      </div>

    </div>

  );

}