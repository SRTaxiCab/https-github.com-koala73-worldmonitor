"use client";
import { useState } from "react";
import { NEWS_FEED, type NewsItem } from "@/lib/data";

const CATEGORY_COLORS: Record<string, string> = {
  conflict: "#ff4444",
  political: "#ff7744",
  economic: "#44aaff",
  military: "#aa44ff",
  cyber: "#00ffff",
  disaster: "#ffaa00",
  diplomatic: "#00ff88",
};

const SEVERITY_COLORS: Record<string, string> = {
  critical: "#ff4444",
  high: "#ff7744",
  medium: "#ffaa00",
  low: "#44aaff",
};

export default function NewsFeed() {
  const [filter, setFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filters = ["all", "conflict", "military", "political", "economic", "cyber", "disaster"];

  const filtered = filter === "all"
    ? NEWS_FEED
    : NEWS_FEED.filter((n) => n.category === filter);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#0d140d",
        border: "1px solid #1a2a1a",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div className="panel-header" style={{ flexShrink: 0 }}>
        <div className="dot-live" />
        <span className="panel-header-title">INTELLIGENCE FEED</span>
        <span
          style={{
            marginLeft: "auto",
            fontSize: 9,
            color: "#4a6a4a",
          }}
        >
          {NEWS_FEED.length} ITEMS
        </span>
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: 4,
          padding: "4px 8px",
          borderBottom: "1px solid #1a2a1a",
          flexWrap: "wrap",
          flexShrink: 0,
        }}
      >
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              fontSize: 9,
              padding: "1px 5px",
              borderRadius: 2,
              cursor: "pointer",
              background:
                filter === f
                  ? f === "all"
                    ? "rgba(0, 255, 136, 0.15)"
                    : `${CATEGORY_COLORS[f] || "#00ff88"}22`
                  : "transparent",
              border: `1px solid ${
                filter === f
                  ? f === "all"
                    ? "#00ff88"
                    : CATEGORY_COLORS[f] || "#00ff88"
                  : "#1a2a1a"
              }`,
              color:
                filter === f
                  ? f === "all"
                    ? "#00ff88"
                    : CATEGORY_COLORS[f] || "#00ff88"
                  : "#4a6a4a",
              textTransform: "uppercase" as const,
              letterSpacing: "0.04em",
              fontWeight: 600,
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Feed items */}
      <div style={{ overflowY: "auto", flex: 1 }}>
        {filtered.map((item, idx) => (
          <NewsItemRow
            key={item.id}
            item={item}
            isExpanded={expandedId === item.id}
            onToggle={() =>
              setExpandedId((prev) => (prev === item.id ? null : item.id))
            }
            isAlternate={idx % 2 === 1}
          />
        ))}
      </div>
    </div>
  );
}

function NewsItemRow({
  item,
  isExpanded,
  onToggle,
  isAlternate,
}: {
  item: NewsItem;
  isExpanded: boolean;
  onToggle: () => void;
  isAlternate: boolean;
}) {
  const catColor = CATEGORY_COLORS[item.category] || "#00ff88";
  const sevColor = SEVERITY_COLORS[item.severity] || "#ffaa00";

  return (
    <div
      onClick={onToggle}
      style={{
        padding: "6px 8px",
        borderBottom: "1px solid #0f1a0f",
        background: isAlternate ? "#0a110a" : "transparent",
        cursor: "pointer",
        transition: "background 0.1s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.background = "#111811";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.background = isAlternate
          ? "#0a110a"
          : "transparent";
      }}
    >
      <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
        {/* Severity indicator */}
        <div
          style={{
            width: 2,
            alignSelf: "stretch",
            background: sevColor,
            borderRadius: 1,
            flexShrink: 0,
            minHeight: 16,
          }}
        />

        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Category + region + time */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 4,
              marginBottom: 2,
            }}
          >
            <span
              style={{
                fontSize: 8,
                fontWeight: 700,
                color: catColor,
                background: `${catColor}15`,
                border: `1px solid ${catColor}30`,
                padding: "0 3px",
                borderRadius: 1,
                letterSpacing: "0.04em",
                textTransform: "uppercase" as const,
              }}
            >
              {item.category}
            </span>
            <span style={{ fontSize: 8, color: "#4a6a4a" }}>
              {item.region}
            </span>
            <span style={{ marginLeft: "auto", fontSize: 8, color: "#3a5a3a" }}>
              {item.time}
            </span>
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: 10,
              color: "#c0dcc0",
              lineHeight: 1.3,
              fontWeight: item.severity === "critical" ? 600 : 400,
            }}
          >
            {item.severity === "critical" && (
              <span style={{ color: sevColor, marginRight: 3 }}>▶</span>
            )}
            {item.title}
          </div>

          {/* Source */}
          <div
            style={{
              fontSize: 8,
              color: "#3a5a3a",
              marginTop: 1,
            }}
          >
            {item.source}
          </div>
        </div>
      </div>
    </div>
  );
}
