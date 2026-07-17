"use client";

export default function LiveTasks() {

  const recommendations = [

    "Shift GPU training jobs to 2:00 AM for lower energy cost.",

    "Enable Free-Air Cooling for the next 6 hours.",

    "Battery can supply 34% of current AI workload.",

    "Solar generation is sufficient until 5 PM.",

    "Carbon emissions reduced by 28% after optimization."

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
          marginBottom: 25,
        }}
      >
        💡 Live Recommendations
      </h2>

      {recommendations.map((item, index) => (

        <div
          key={index}
          style={{
            background: "#07131F",
            marginBottom: 15,
            padding: 18,
            borderRadius: 12,
            color: "#CBD5E1",
            borderLeft: "5px solid #22C55E",
          }}
        >
          ✅ {item}
        </div>

      ))}

    </div>

  );

}