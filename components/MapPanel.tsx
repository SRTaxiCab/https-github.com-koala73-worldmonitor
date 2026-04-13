"use client";
import { useEffect, useRef, useState } from "react";
import { CONFLICT_EVENTS, MILITARY_ASSETS, LAYER_OPTIONS } from "@/lib/data";

const SEVERITY_COLORS: Record<string, string> = {
  critical: "#ff4444",
  high: "#ff7744",
  medium: "#ffaa00",
  low: "#44aaff",
};

const EVENT_ICONS: Record<string, string> = {
  conflict: "⚔",
  airstrike: "✈",
  military: "⬟",
  protest: "✊",
  disaster: "⚠",
};

export default function MapPanel() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<unknown>(null);
  const [layers, setLayers] = useState(LAYER_OPTIONS);
  const [selectedEvent, setSelectedEvent] = useState<typeof CONFLICT_EVENTS[0] | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const toggleLayer = (id: string) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, enabled: !l.enabled } : l))
    );
  };

  useEffect(() => {
    // Dynamically import leaflet (client-side only)
    import("leaflet").then((L) => {
      if (!mapRef.current || mapInstance.current) return;

      const map = L.map(mapRef.current, {
        center: [20, 10],
        zoom: 2,
        minZoom: 2,
        maxZoom: 10,
        zoomControl: true,
        attributionControl: false,
      });

      // OpenStreetMap tile layer (we'll dark-mode it via CSS)
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(map);

      // Add conflict event markers
      CONFLICT_EVENTS.forEach((ev) => {
        const color = SEVERITY_COLORS[ev.severity] || "#ffaa00";
        const icon = EVENT_ICONS[ev.type] || "●";

        const divIcon = L.divIcon({
          html: `<div style="
            width: 18px; height: 18px; border-radius: 50%;
            background: ${color}22; border: 2px solid ${color};
            display: flex; align-items: center; justify-content: center;
            font-size: 8px; color: ${color};
            animation: pulse 2s infinite;
            cursor: pointer;
          ">${icon}</div>`,
          className: "",
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });

        const marker = L.marker([ev.lat, ev.lng], { icon: divIcon }).addTo(map);
        marker.bindPopup(`
          <div style="min-width: 160px; font-family: monospace; font-size: 11px;">
            <div style="font-weight: 700; color: ${color}; margin-bottom: 4px;">${ev.country}</div>
            <div style="color: #c0dcc0; margin-bottom: 4px;">${ev.title}</div>
            ${ev.casualties ? `<div style="color: #ff7744; margin-bottom: 2px;">Casualties: ${ev.casualties}</div>` : ""}
            <div style="color: #6a8a6a; font-size: 10px;">${ev.time}</div>
          </div>
        `);
      });

      // Add military asset markers
      MILITARY_ASSETS.forEach((asset) => {
        const color = "#44aaff";
        const icon = asset.type === "naval" ? "⚓" : "✈";

        const divIcon = L.divIcon({
          html: `<div style="
            width: 16px; height: 16px; border-radius: 2px;
            background: rgba(68, 170, 255, 0.15); border: 1px solid ${color};
            display: flex; align-items: center; justify-content: center;
            font-size: 8px; color: ${color};
            cursor: pointer;
          ">${icon}</div>`,
          className: "",
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        });

        const marker = L.marker([asset.lat, asset.lng], { icon: divIcon }).addTo(map);
        marker.bindPopup(`
          <div style="min-width: 140px; font-family: monospace; font-size: 11px;">
            <div style="font-weight: 700; color: ${color}; margin-bottom: 4px;">${asset.callsign}</div>
            <div style="color: #8aaa8a; margin-bottom: 2px;">Country: ${asset.country}</div>
            ${asset.speed ? `<div style="color: #8aaa8a;">Speed: ${asset.speed}</div>` : ""}
            ${asset.altitude ? `<div style="color: #8aaa8a;">Alt: ${asset.altitude}</div>` : ""}
          </div>
        `);
      });

      mapInstance.current = map;
      setIsLoaded(true);
    });

    return () => {
      if (mapInstance.current) {
        (mapInstance.current as { remove: () => void }).remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#0a0a0a",
        border: "1px solid #1a2a1a",
        flex: 1,
        minHeight: 0,
        position: "relative",
      }}
    >
      {/* Map header */}
      <div
        style={{
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 10px",
          background: "#0d140d",
          borderBottom: "1px solid #1a2a1a",
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div className="dot-live" />
          <span className="panel-header-title">STRATEGIC OVERVIEW MAP</span>
        </div>

        {/* Layer toggles */}
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {layers.slice(0, 6).map((layer) => (
            <button
              key={layer.id}
              onClick={() => toggleLayer(layer.id)}
              style={{
                fontSize: 9,
                padding: "1px 5px",
                borderRadius: 2,
                cursor: "pointer",
                background: layer.enabled
                  ? `${layer.color}22`
                  : "transparent",
                border: `1px solid ${layer.enabled ? layer.color : "#2a3a2a"}`,
                color: layer.enabled ? layer.color : "#4a6a4a",
                fontWeight: 600,
                letterSpacing: "0.04em",
                textTransform: "uppercase" as const,
                transition: "all 0.15s",
              }}
            >
              {layer.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 9, color: "#4a6a4a" }}>
            {CONFLICT_EVENTS.length} EVENTS
          </span>
          <span style={{ fontSize: 9, color: "#4a6a4a" }}>
            {MILITARY_ASSETS.length} ASSETS
          </span>
        </div>
      </div>

      {/* Map container */}
      <div style={{ position: "relative", flex: 1 }}>
        <div
          ref={mapRef}
          style={{ width: "100%", height: "100%" }}
        />

        {/* Overlay: loading state */}
        {!isLoaded && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#020a08",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 20,
              color: "#2a4a2a",
              fontSize: 11,
            }}
          >
            INITIALIZING GEOSPATIAL LAYER...
          </div>
        )}

        {/* Legend */}
        <div
          style={{
            position: "absolute",
            bottom: 8,
            left: 8,
            background: "rgba(10, 15, 10, 0.92)",
            border: "1px solid #1a2a1a",
            borderRadius: 2,
            padding: "6px 8px",
            zIndex: 1000,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <span style={{ fontSize: 8, color: "#4a6a4a", letterSpacing: "0.08em" }}>LEGEND</span>
          {[
            { label: "Critical", color: "#ff4444" },
            { label: "High", color: "#ff7744" },
            { label: "Medium", color: "#ffaa00" },
            { label: "Military", color: "#44aaff" },
          ].map((l) => (
            <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: `${l.color}33`,
                  border: `1px solid ${l.color}`,
                }}
              />
              <span style={{ fontSize: 9, color: "#6a8a6a" }}>{l.label}</span>
            </div>
          ))}
        </div>

        {/* Coordinates display */}
        <div
          style={{
            position: "absolute",
            bottom: 8,
            right: 8,
            background: "rgba(10, 15, 10, 0.92)",
            border: "1px solid #1a2a1a",
            padding: "4px 6px",
            borderRadius: 2,
            zIndex: 1000,
            fontSize: 9,
            color: "#4a6a4a",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <div>ZOOM: 2</div>
          <div>CRS: EPSG:4326</div>
        </div>
      </div>
    </div>
  );
}
