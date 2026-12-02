import { useState } from "react";
import ColorPicker from "./Colorpicker";
import { isGrad } from "./colorUtils";

export default function SwatchRow({ label, colors, selected, onSelect }) {
  const [pickerOpen,   setPickerOpen]   = useState(false);
  const [customColor,  setCustomColor]  = useState(selected);

  const handleCustom = (c) => { setCustomColor(c); onSelect(c); };

  return (
    <div style={{ marginBottom: 14, position: "relative" }}>
      <p style={{ fontSize: 12, fontWeight: 600, color: "#444", marginBottom: 8 }}>{label}</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        {colors.map((c, i) => {
          const sel = selected === c;
          return (
            <div
              key={i}
              onClick={() => onSelect(c)}
              title={c}
              style={{
                width: 26, height: 26, borderRadius: "50%", cursor: "pointer",
                backgroundImage:  isGrad(c) ? c    : "none",
                backgroundColor:  isGrad(c) ? "transparent" : c,
                border: sel
                  ? "3px solid #1976d2"
                  : (c === "#ffffff" || c === "#f5e500") ? "2px solid #ccc" : "2px solid transparent",
                boxShadow:  sel ? "0 0 0 2px #1976d240" : "none",
                transform:  sel ? "scale(1.18)" : "scale(1)",
                transition: "all 0.15s", flexShrink: 0,
              }}
            />
          );
        })}

        {/* Custom colour wheel */}
        <div
          onClick={() => setPickerOpen(!pickerOpen)}
          title="Custom color"
          style={{
            width: 26, height: 26, borderRadius: "50%", cursor: "pointer",
            background: "conic-gradient(red,yellow,lime,aqua,blue,magenta,red)",
            border: "2px solid #ccc", flexShrink: 0,
          }}
        />
      </div>

      {pickerOpen && (
        <ColorPicker
          color={customColor || "#ffffff"}
          onChange={handleCustom}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  );
}