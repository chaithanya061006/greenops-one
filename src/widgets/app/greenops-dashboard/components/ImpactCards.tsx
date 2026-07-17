"use client";

const cards = [
  {
    title: "CO₂ Saved",
    value: "130 kg",
    icon: "🌍",
    color: "#22C55E",
  },
  {
    title: "Energy Saved",
    value: "42%",
    icon: "⚡",
    color: "#FACC15",
  },
  {
    title: "Water Saved",
    value: "18%",
    icon: "💧",
    color: "#38BDF8",
  },
  {
    title: "Cost Savings",
    value: "$4,250",
    icon: "💰",
    color: "#FB923C",
  },
  {
    title: "ESG Score",
    value: "96 / 100",
    icon: "🌱",
    color: "#A855F7",
  },
];

export default function ImpactCards() {

  return (

    <div
      style={{
        marginTop: 35,
      }}
    >

      <h2
        style={{
          color: "#4ADE80",
          marginBottom: 25,
        }}
      >
        🌎 Sustainability Impact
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
              background: "#111827",
              borderRadius: 20,
              padding: 25,
              borderTop: `5px solid ${card.color}`,
            }}
          >

            <div
              style={{
                fontSize: 42,
              }}
            >
              {card.icon}
            </div>

            <h3
              style={{
                marginTop: 15,
                color: "#CBD5E1",
              }}
            >
              {card.title}
            </h3>

            <h1
              style={{
                color: card.color,
                marginTop: 10,
              }}
            >
              {card.value}
            </h1>

          </div>

        ))}

      </div>

    </div>

  );

}