"use client";

const data = [
  {
    metric: "Energy Usage",
    before: "82%",
    after: "61%",
  },
  {
    metric: "Carbon Emissions",
    before: "420 kg",
    after: "290 kg",
  },
  {
    metric: "Cooling Efficiency",
    before: "65%",
    after: "95%",
  },
  {
    metric: "Water Consumption",
    before: "58%",
    after: "81%",
  },
  {
    metric: "Battery Utilization",
    before: "42%",
    after: "73%",
  },
];

export default function Comparison() {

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
        📈 Before vs After Optimization
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          color: "white",
        }}
      >

        <thead>

          <tr
            style={{
              background: "#1F2937",
            }}
          >
            <th style={{ padding: 15 }}>Metric</th>
            <th style={{ padding: 15 }}>Before</th>
            <th style={{ padding: 15 }}>After</th>
          </tr>

        </thead>

        <tbody>

          {data.map((item) => (

            <tr
              key={item.metric}
              style={{
                borderBottom: "1px solid #334155",
              }}
            >

              <td style={{ padding: 15 }}>
                {item.metric}
              </td>

              <td
                style={{
                  padding: 15,
                  color: "#EF4444",
                  fontWeight: "bold",
                }}
              >
                {item.before}
              </td>

              <td
                style={{
                  padding: 15,
                  color: "#22C55E",
                  fontWeight: "bold",
                }}
              >
                {item.after}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}