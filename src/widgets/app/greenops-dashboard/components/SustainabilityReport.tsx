"use client";

export default function SustainabilityReport() {

  const cards = [
    {
      title: "Energy Saved",
      value: "42%",
      color: "#22C55E",
    },
    {
      title: "Carbon Reduced",
      value: "31%",
      color: "#10B981",
    },
    {
      title: "Water Saved",
      value: "18%",
      color: "#3B82F6",
    },
    {
      title: "Renewable Usage",
      value: "74%",
      color: "#F59E0B",
    },
    {
      title: "ESG Score",
      value: "96 / 100",
      color: "#8B5CF6",
    },
  ];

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
          marginBottom: 30,
        }}
      >
        📊 Sustainability Report
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 20,
        }}
      >

        {cards.map((card) => (

          <div
            key={card.title}
            style={{
              background: "#07131F",
              borderRadius: 15,
              padding: 25,
              borderLeft: `6px solid ${card.color}`,
            }}
          >

            <div
              style={{
                color: "#94A3B8",
                fontSize: 16,
              }}
            >
              {card.title}
            </div>

            <div
              style={{
                marginTop: 15,
                color: card.color,
                fontSize: 34,
                fontWeight: "bold",
              }}
            >
              {card.value}
            </div>

          </div>

        ))}

      </div>

    </div>

  );

}