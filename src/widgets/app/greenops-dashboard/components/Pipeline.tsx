"use client";

interface PipelineProps {
  tools: string[];
  currentTool: number;
  completedTools: number[];
}

export default function Pipeline({
  tools,
  currentTool,
  completedTools,
}: PipelineProps) {
  return (
    <div
      style={{
        marginTop: 40,
        background: "#111827",
        borderRadius: 20,
        padding: 30,
      }}
    >
      <h2
        style={{
          color: "#4ADE80",
          marginBottom: 25,
        }}
      >
        MCP Orchestration Pipeline
      </h2>

      {tools.map((tool, index) => {

        const completed =
          completedTools.includes(index);

        const running =
          currentTool === index;

        return (

          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 18,
              padding: 15,
              borderRadius: 12,
              background: running
                ? "#1E3A8A"
                : completed
                ? "#14532D"
                : "#1F2937",
              transition: "0.4s",
            }}
          >

            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: completed
                  ? "#22C55E"
                  : running
                  ? "#3B82F6"
                  : "#6B7280",
                marginRight: 15,
              }}
            />

            <div style={{ flex: 1 }}>

              <strong>{tool}</strong>

            </div>

            <div>

              {completed
                ? "✅ Completed"
                : running
                ? "⚡ Running"
                : "Waiting"}

            </div>

          </div>

        );

      })}

    </div>
  );
}