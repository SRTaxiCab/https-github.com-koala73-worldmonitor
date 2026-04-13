"use client";
import { TICKER_ITEMS } from "@/lib/data";

export default function TickerTape() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      style={{
        height: 24,
        background: "#060e06",
        borderBottom: "1px solid #1a2a1a",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          fontSize: 9,
          color: "#ff4444",
          fontWeight: 700,
          padding: "0 8px",
          background: "#ff4444",
          color: "#000",
          height: "100%",
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
          letterSpacing: "0.08em",
        }}
      >
        FLASH
      </div>
      <div style={{ overflow: "hidden", flex: 1 }}>
        <div className="ticker-inner" style={{ gap: 0 }}>
          {doubled.map((item, i) => (
            <span key={i} style={{ color: "#8aaa8a", fontSize: 10, marginRight: 0 }}>
              {item}
              <span style={{ color: "#1e3a1e", marginInline: 24 }}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
