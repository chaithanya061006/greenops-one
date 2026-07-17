"use client";

export default function LoadingScreen() {

  return (

    <div
      style={{
        background:"#07131F",
        border:"1px solid #1E293B",
        borderRadius:"20px",
        padding:"40px",
        marginBottom:"30px",
        textAlign:"center"
      }}
    >

      <h2
        style={{
          color:"#4ADE80",
          marginBottom:"25px"
        }}
      >
        Initializing GreenOps One
      </h2>

      <div
        style={{
          width:"100%",
          height:"18px",
          background:"#1E293B",
          borderRadius:"20px",
          overflow:"hidden"
        }}
      >

        <div
          style={{
            width:"65%",
            height:"100%",
            background:"#22C55E",
            transition:"1s"
          }}
        />

      </div>

      <p
        style={{
          marginTop:"25px",
          color:"#94A3B8",
          fontSize:"18px"
        }}
      >
        Connecting to MCP Orchestrator...
      </p>

    </div>

  );

}