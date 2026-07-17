"use client";

export default function ControlPanel() {
  return (
    <div
      style={{
        background: "#111827",
        borderRadius: "20px",
        padding: "30px",
        marginBottom: "35px",
      }}
    >
      <h2
        style={{
          color: "#4ADE80",
          marginBottom: "25px",
        }}
      >
        Executive Control Panel
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "25px",
        }}
      >
        <Slider title="GPU Load" value={82} />

        <Slider title="Outside Temperature" value={31} />

        <Slider title="Solar Generation" value={74} />

        <Slider title="Battery" value={88} />

        <Slider title="Water Availability" value={67} />

        <Slider title="Carbon Intensity" value={29} />
      </div>
    </div>
  );
}

function Slider(props: any) {
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
        }}
      >
        <span>{props.title}</span>
        <span>{props.value}%</span>
      </div>

      <input
        type="range"
        value={props.value}
        readOnly
        style={{
          width: "100%",
        }}
      />
    </div>
  );
}