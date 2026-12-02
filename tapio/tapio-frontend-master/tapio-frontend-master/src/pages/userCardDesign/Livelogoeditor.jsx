import { Upload, Trash2, Minus, Plus, ArrowLeft, ArrowRight, ArrowUp, ArrowDown } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════
   LiveLogoEditor
   — Move arrows + zoom + upload/remove in one panel.
   — Every interaction updates state immediately → card updates live.
═══════════════════════════════════════════════════════════════════ */
export default function LiveLogoEditor({
  src,
  zoom,    setZoom,
  pos,     setPos,
  onUpload,
  onRemove,
  step = 6,
}) {
  const move = (dx, dy) => setPos((p) => ({ x: p.x + dx, y: p.y + dy }));

  const btn = (extra = {}) => ({
    display: "flex", alignItems: "center", justifyContent: "center",
    width: 38, height: 38, borderRadius: 8,
    border: "1.5px solid #e0e0e0", background: "#fafafa",
    cursor: "pointer", color: "#333", userSelect: "none",
    transition: "background 0.1s", flexShrink: 0,
    ...extra,
  });

  const flash = (e) => {
    e.currentTarget.style.background = "#e8f0fe";
    setTimeout(() => {
      try { e.currentTarget.style.background = "#fafafa"; } catch (_) {}
    }, 140);
  };

  return (
    <div style={{ border: "1.5px dashed #ddd", borderRadius: 10, padding: 14, marginBottom: 4 }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: "#444", display: "block", marginBottom: 10 }}>
        Logo Controls
      </span>

      {/* Upload / Remove */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button
          onClick={onUpload}
          style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            background: "#f5f5f5", border: "1.5px solid #ddd", borderRadius: 8,
            padding: "9px 12px", fontSize: 13, fontWeight: 600, cursor: "pointer", color: "#333",
          }}
        >
          <Upload size={14} /> {src ? "Change Logo" : "Upload Logo"}
        </button>

        {src && (
          <button
            onClick={onRemove}
            style={btn({ border: "1.5px solid #fecaca", background: "#fff5f5", color: "#e53935" })}
          >
            <Trash2 size={15} />
          </button>
        )}
      </div>

      {/* Zoom */}
      <div style={{ marginBottom: 12 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: "#666", marginBottom: 6 }}>Size</p>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button
            style={btn()}
            onClick={(e) => { flash(e); setZoom((z) => Math.max(0.3, parseFloat((z - 0.05).toFixed(2)))); }}
          >
            <Minus size={14} />
          </button>
          <input
            type="range" min={0.3} max={2.5} step={0.05} value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            style={{ flex: 1, accentColor: "#1976d2", height: 4 }}
          />
          <button
            style={btn()}
            onClick={(e) => { flash(e); setZoom((z) => Math.min(2.5, parseFloat((z + 0.05).toFixed(2)))); }}
          >
            <Plus size={14} />
          </button>
          <span style={{ fontSize: 12, color: "#888", minWidth: 34, textAlign: "right" }}>
            {Math.round(zoom * 100)}%
          </span>
        </div>
      </div>

      {/* D-Pad */}
      <div>
        <p style={{ fontSize: 11, fontWeight: 600, color: "#666", marginBottom: 6 }}>
          Position <span style={{ fontWeight: 400, color: "#bbb" }}>({step}px / click)</span>
        </p>
        <div style={{
          display: "grid",
          gridTemplateColumns: "38px 38px 38px",
          gridTemplateRows:    "38px 38px 38px",
          gap: 4, width: "fit-content",
        }}>
          <div />
          <button style={btn()} onClick={(e) => { flash(e); move(0, -step); }} title="Up">
            <ArrowUp size={15} />
          </button>
          <div />

          <button style={btn()} onClick={(e) => { flash(e); move(-step, 0); }} title="Left">
            <ArrowLeft size={15} />
          </button>
          <div style={{
            width: 38, height: 38, borderRadius: 8, background: "#f4f4f4",
            border: "1.5px solid #eee", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#ccc" }} />
          </div>
          <button style={btn()} onClick={(e) => { flash(e); move(step, 0); }} title="Right">
            <ArrowRight size={15} />
          </button>

          <div />
          <button style={btn()} onClick={(e) => { flash(e); move(0, step); }} title="Down">
            <ArrowDown size={15} />
          </button>
          <div />
        </div>
      </div>

      <p style={{ fontSize: 10, color: "#ccc", marginTop: 8 }}>
        You can also drag the logo directly on the card
      </p>
    </div>
  );
}