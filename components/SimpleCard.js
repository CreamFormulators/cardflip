// components/SimpleCard.js
import React from "react"

export default function SimpleCard({ variant, style }) {
  const base = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
    fontSize: 18,
    color: "#111",
    userSelect: "none",
    ...style,
  }

  if (variant === "Front") {
    return <div style={{ ...base, background: "linear-gradient(135deg,#fff,#f7f7f9)" }}>FRONT</div>
  }
  return <div style={{ ...base, background: "linear-gradient(135deg,#2b6df6,#2058d4)", color: "#fff" }}>BACK</div>
}