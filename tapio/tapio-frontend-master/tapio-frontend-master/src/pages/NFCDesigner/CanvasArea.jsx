import React from "react";
import { colors } from "./styles";
import { LoadingOutlined } from "@ant-design/icons";
import { getCardDimensions } from "./constants";
export default function CanvasArea({
  canvasEl,
  side,
  orientation, // "landscape" | "portrait"
  zoom,
  setZoom,
  borderR,
  sel,
  onUndo,
  onRedo,
  onClear,
  onExport,
  onExportBoth,
  handleSaveDesign,
  saving,
}) {
  const { w, h } = getCardDimensions(orientation);
  const toolBtn = (label, onClick, style = {}) => (
    <button
      onClick={onClick}
      style={{
        padding: "5px 12px",
        background: colors.surface,
        color: colors.textSecondary,
        border: `1px solid ${colors.borderMid}`,
        borderRadius: 7,
        cursor: "pointer",
        fontSize: 13,
        ...style,
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        background: colors.bg,
        overflow: "hidden",
      }}
    >
      {/* ── Toolbar ── */}
      <div
        style={{
          height: 48,
          borderBottom: `1px solid ${colors.border}`,
          display: "flex",
          alignItems: "center",
          padding: "0 14px",
          gap: 8,
          background: colors.panel,
          flexShrink: 0,
        }}
      >
        {toolBtn("↩", onUndo, { title: "Undo" })}
        {toolBtn("↪", onRedo, { title: "Redo" })}

        <div
          style={{
            width: 1,
            height: 24,
            background: colors.border,
            margin: "0 4px",
          }}
        />

        <span style={{ color: colors.textMuted, fontSize: 12 }}>Zoom</span>
        <input
          type="range"
          min={30}
          max={500}
          value={Math.round(zoom * 100)}
          onChange={(e) => setZoom(+e.target.value / 100)}
          style={{ width: 80, accentColor: colors.accent }}
        />
        <span style={{ color: colors.textSecondary, fontSize: 12, width: 34 }}>
          {Math.round(zoom * 100)}%
        </span>

        <div style={{ flex: 1 }} />
        {/* Orientation indicator badge */}
        <div
          style={{
            padding: "3px 10px",
            background: orientation === "portrait" ? "#7c3aed22" : "#3b6ef022",
            color: orientation === "portrait" ? "#7c3aed" : colors.accent,
            borderRadius: 20,
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: 1,
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          {/* Mini card shape */}
          <span
            style={{
              display: "inline-block",
              width: orientation === "landscape" ? 14 : 9,
              height: orientation === "landscape" ? 9 : 14,
              border: `2px solid currentColor`,
              borderRadius: 2,
              flexShrink: 0,
            }}
          />
          {orientation}
        </div>
        <button
          onClick={onClear}
          style={{
            padding: "6px 12px",
            background: colors.surface,
            color: colors.red,
            border: `1px solid ${colors.redBorder}`,
            borderRadius: 7,
            cursor: "pointer",
            fontSize: 12,
          }}
        >
          🗑 Clear
        </button>

        <button
          onClick={onExport}
          style={{
            padding: "7px 14px",
            background: colors.green,
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 12,
          }}
        >
          ↓ Export
        </button>

        <button
          onClick={onExportBoth}
          style={{
            padding: "7px 14px",
            background: colors.accent,
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 700,
            fontSize: 12,
          }}
        >
          ↓ Both Sides
        </button>
        <button
          onClick={handleSaveDesign}
          disabled={saving}
          style={{
            padding: "7px 14px",
            background: saving ? "#9ca3af" : colors.green, // gray when disabled
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: saving ? "not-allowed" : "pointer",
            fontWeight: 700,
            fontSize: 12,
            opacity: saving ? 0.7 : 1,
          }}
        >
          {saving ? (
            <>
              <LoadingOutlined className="text-xl !text-red-500 " /> Saving...
            </>
          ) : (
            "↓ Save Design"
          )}
        </button>
      </div>

      {/* ── Stage ── */}
      <div
        style={{
          flex: 1,
          overflow: "auto",
          position: "relative",
        }}
      >
        {/* Dot grid background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(#d0d4db 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            opacity: 0.4,
            pointerEvents: "none",
          }}
        />

        {/* Scrollable content */}
        <div
          style={{
            minWidth: "100%",
            minHeight: "100%",
            display: "flex",
            justifyContent: zoom <= 1 ? "center" : "flex-start",
            alignItems: zoom <= 1 ? "center" : "flex-start",
            padding: 40,
            boxSizing: "border-box",
          }}
        >
          {/* Scaled canvas */}
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: zoom <= 1 ? "center center" : "top left", // 🔥 important for scroll
              position: "relative",
            }}
          >
            <canvas
              ref={canvasEl}
              style={{
                borderRadius: borderR,
                boxShadow:
                  "0 0 0 1px #d0d4db, 0 8px 40px rgba(0,0,0,.12), 0 2px 8px rgba(0,0,0,.08)",
                display: "block",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Status Bar ── */}
      <div
        style={{
          height: 28,
          borderTop: `1px solid ${colors.border}`,
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 16,
          background: colors.panel,
          flexShrink: 0,
        }}
      >
        <span style={{ color: colors.textMuted, fontSize: 11 }}>
          {w} × {h} px · CR-80 ·{" "}
          {orientation === "landscape" ? "Horizontal" : "Vertical"}
        </span>
        <span style={{ color: colors.border }}>|</span>
        <span style={{ color: colors.textMuted, fontSize: 11 }}>
          {sel ? `✎ ${sel.type}` : "No selection — click an object"}
        </span>
      </div>
    </div>
  );
}
