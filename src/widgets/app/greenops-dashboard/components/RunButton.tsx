"use client";

type RunButtonProps = {
  running: boolean;
  onRun: () => void;
};

export default function RunButton({
  running,
  onRun,
}: RunButtonProps) {
  return (
    <button
      onClick={onRun}
      disabled={running}
      style={{
        background: running
          ? "#334155"
          : "linear-gradient(90deg,#22C55E,#16A34A)",
        color: "white",
        border: "none",
        borderRadius: "16px",
        padding: "18px 36px",
        fontSize: "18px",
        fontWeight: 700,
        cursor: running ? "not-allowed" : "pointer",
        transition: "0.3s",
        boxShadow: running
          ? "none"
          : "0 0 25px rgba(34,197,94,.35)"
      }}
    >
      {running
        ? "⚙ Autonomous Optimization Running..."
        : "▶ Run Autonomous Optimization"}
    </button>
  );
}