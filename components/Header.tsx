"use client";
import { useState, useEffect } from "react";
import { STATS } from "@/lib/data";

export default function Header() {
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toUTCString().slice(17, 25));
      setDate(now.toUTCString().slice(0, 16));
    };
    update();
    const iv = setInterval(update, 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <header
      style={{
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 12px",
        background: "#0d140d",
        borderBottom: "1px solid #1a2a1a",
        flexShrink: 0,
        gap: 8,
        zIndex: 100,
      }}
    >
      {/* Left: Logo + stats */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#00ff88",
              animation: "pulse 1.5s ease-in-out infinite",
            }}
          />
          <span
            style={{
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.1em",
              color: "#00ff88",
              textTransform: "uppercase",
            }}
          >
            WORLD MONITOR
          </span>
          <span
            style={{
              fontSize: 9,
              color: "#4a6a4a",
              background: "#0a1a0a",
              padding: "1px 4px",
              borderRadius: 2,
              border: "1px solid #1a2a1a",
            }}
          >
            v2.6.7
          </span>
        </div>

        <div style={{ width: 1, height: 20, background: "#1a2a1a" }} />

        {/* Quick stats */}
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { label: "CONFLICTS", value: STATS.activeConflicts, color: "#ff4444" },
            { label: "ALERTS", value: STATS.alertsToday.toLocaleString(), color: "#ffaa00" },
            { label: "SOURCES", value: STATS.newsSourcesLive, color: "#44aaff" },
          ].map((s) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ fontSize: 9, color: "#4a6a4a", letterSpacing: "0.06em" }}>
                {s.label}
              </span>
              <span style={{ fontSize: 11, fontWeight: 700, color: s.color }}>
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Center: ticker items (abbreviated) */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          gap: 4,
          marginInline: 16,
        }}
      >
        <span style={{ fontSize: 9, color: "#ff4444", fontWeight: 700, flexShrink: 0, letterSpacing: "0.08em" }}>
          LIVE
        </span>
        <div
          style={{
            fontSize: 10,
            color: "#8aaa8a",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          🔴 NATO SACEUR elevates readiness &nbsp;|&nbsp; ⚠️ DPRK ballistic test detected &nbsp;|&nbsp; 💹 VIX +13% geopolitical risk &nbsp;|&nbsp; ⚓ CSG repositioned South China Sea
        </div>
      </div>

      {/* Right: clock + status */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 9, color: "#4a6a4a" }}>UTC</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#c0dcc0", fontVariantNumeric: "tabular-nums" }}>
            {time}
          </span>
          <span style={{ fontSize: 9, color: "#4a6a4a" }}>{date}</span>
        </div>

        <div style={{ width: 1, height: 20, background: "#1a2a1a" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00ff88" }} />
          <span style={{ fontSize: 9, color: "#4a8a4a" }}>SYSTEM NOMINAL</span>
        </div>

        <div
          style={{
            fontSize: 9,
            padding: "2px 6px",
            background: "rgba(255, 68, 68, 0.15)",
            border: "1px solid rgba(255,68,68,0.3)",
            borderRadius: 2,
            color: "#ff4444",
            fontWeight: 700,
            letterSpacing: "0.06em",
          }}
        >
          {STATS.criticalEvents} CRITICAL
        </div>
      </div>
    </header>
  );
}
