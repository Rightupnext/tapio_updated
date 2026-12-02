import { useRef } from "react";
import ICONS from "../../constants/icons";
import { COLORS } from "../../constants/theme";

// ── Bare SVG icon ─────────────────────────────────────────────────────────────
export function Icon({ name, size = 16, color = "currentColor", style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, ...style }}>
      <path d={ICONS[name]} />
    </svg>
  );
}

// ── Section heading ───────────────────────────────────────────────────────────
export function SectionHead({ title }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "20px 0 14px" }}>
      <div style={{ width: 14, height: 2, background: COLORS.primary, borderRadius: 2 }} />
      <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.primary, textTransform: "uppercase", letterSpacing: "0.15em" }}>
        {title}
      </span>
      <div style={{ flex: 1, height: 1, background: COLORS.primaryLight }} />
    </div>
  );
}

// ── Text / textarea input ─────────────────────────────────────────────────────
export function FInput({ label, required, type = "text", placeholder, value, onChange, textarea }) {
  const base = {
    width: "100%", boxSizing: "border-box",
    background: COLORS.inputBg, border: `1.5px solid ${COLORS.border}`,
    borderRadius: 10, padding: "9px 13px",
    fontSize: 13, color: COLORS.textMain,
    outline: "none", resize: "none", fontFamily: "inherit",
    transition: "border-color 0.15s, background 0.15s",
  };
  const focus = (e) => { e.target.style.borderColor = COLORS.primary; e.target.style.background = "#fff"; };
  const blur  = (e) => { e.target.style.borderColor = COLORS.border;  e.target.style.background = COLORS.inputBg; };

  return (
    <div style={{ marginBottom: 2 }}>
      {label && (
        <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.textSub, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 5 }}>
          {label}{required && <span style={{ color: COLORS.primary }}> *</span>}
        </div>
      )}
      {textarea
        ? <textarea rows={3} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} style={base} onFocus={focus} onBlur={blur} />
        : <input type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} style={base} onFocus={focus} onBlur={blur} />
      }
    </div>
  );
}

// ── Social platform row ───────────────────────────────────────────────────────
export function SocialRow({ iconName, label, value, onChange }) {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 10, background: COLORS.inputBg, border: `1.5px solid ${COLORS.border}`, borderRadius: 10, padding: "8px 12px", marginBottom: 8, transition: "border-color 0.15s" }}
      onFocus={(e) => (e.currentTarget.style.borderColor = COLORS.primary)}
      onBlur={(e)  => (e.currentTarget.style.borderColor = COLORS.border)}
      tabIndex={-1}
    >
      <Icon name={iconName} size={15} color={COLORS.primary} />
      <span style={{ fontSize: 11, color: COLORS.textMuted, width: 76, flexShrink: 0 }}>{label}</span>
      <input
        type="url" placeholder="https://..." value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ flex: 1, border: "none", background: "transparent", outline: "none", fontSize: 13, color: COLORS.textMain, minWidth: 0, fontFamily: "inherit" }}
      />
    </div>
  );
}

// ── Image uploader with remove support ───────────────────────────────────────
export function ImageUploader({ value, onChange, onRemove, label, hint }) {
  const ref = useRef();

  const onFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    onChange({ preview: URL.createObjectURL(f), file: f });
    // reset input so same file can be re-selected if removed and re-added
    e.target.value = "";
  };

  return (
    <div style={{ marginBottom: 4 }}>
      {label && (
        <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.primary, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>
          {label}
        </div>
      )}

      <div
        onClick={() => !value && ref.current.click()}
        style={{
          border: `2px dashed #d8b4fe`,
          borderRadius: 12,
          minHeight: 80,
          cursor: value ? "default" : "pointer",
          overflow: "hidden",
          transition: "border-color 0.2s",
          position: "relative",
        }}
        onMouseEnter={(e) => { if (!value) e.currentTarget.style.borderColor = COLORS.primary; }}
        onMouseLeave={(e) => { if (!value) e.currentTarget.style.borderColor = "#d8b4fe"; }}
      >
        {value ? (
          <>
            <img
              src={value.preview || value}
              alt=""
              style={{ width: "100%", height: 100, objectFit: "cover", display: "block" }}
            />

            {/* Action overlay — Change + Remove buttons */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                opacity: 0,
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
            >
              {/* Change */}
              <button
                onClick={(e) => { e.stopPropagation(); ref.current.click(); }}
                style={{
                  background: "rgba(255,255,255,0.15)",
                  border: "1.5px solid rgba(255,255,255,0.5)",
                  borderRadius: 8,
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 600,
                  padding: "5px 12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <Icon name="upload" size={13} color="#fff" />
                Change
              </button>

              {/* Remove */}
              {onRemove && (
                <button
                  onClick={(e) => { e.stopPropagation(); onRemove(); }}
                  style={{
                    background: "rgba(220,38,38,0.75)",
                    border: "1.5px solid rgba(255,255,255,0.3)",
                    borderRadius: 8,
                    color: "#fff",
                    fontSize: 12,
                    fontWeight: 600,
                    padding: "5px 12px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <Icon name="trash" size={13} color="#fff" />
                  Remove
                </button>
              )}
            </div>
          </>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, padding: "20px 0", color: "#a78bfa" }}>
            <Icon name="upload" size={20} color={COLORS.primary} />
            <span style={{ fontSize: 11, color: COLORS.textMuted }}>{hint || "Click to upload"}</span>
          </div>
        )}
      </div>

      <input ref={ref} type="file" accept="image/*" style={{ display: "none" }} onChange={onFile} />

      {/* Below-image remove fallback for touch/mobile (always visible when image is set) */}
      {value && onRemove && (
        <button
          onClick={onRemove}
          style={{
            marginTop: 6,
            display: "flex",
            alignItems: "center",
            gap: 5,
            background: "none",
            border: `1px solid ${COLORS.danger}30`,
            borderRadius: 8,
            color: COLORS.danger,
            fontSize: 11,
            fontWeight: 600,
            padding: "4px 10px",
            cursor: "pointer",
          }}
        >
          <Icon name="trash" size={12} color={COLORS.danger} />
          Remove image
        </button>
      )}
    </div>
  );
}

// ── Toggle pill ───────────────────────────────────────────────────────────────
export function TogglePill({ label, on, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "6px 14px", borderRadius: 999,
        fontSize: 12, fontWeight: 600, cursor: "pointer",
        border: `1.5px solid ${on ? COLORS.primary : COLORS.border}`,
        background: on ? COLORS.primary : "#fff",
        color: on ? "#fff" : COLORS.textMuted,
        transition: "all 0.15s",
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: on ? "#fff" : "#d1d5db", display: "inline-block" }} />
      {label}
    </button>
  );
}

// ── Style selector button ─────────────────────────────────────────────────────
export function StyleBtn({ label, active, accent, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        flex: 1, padding: "8px", borderRadius: 10,
        fontSize: 12, fontWeight: 700, cursor: "pointer",
        border: `1.5px solid ${active ? accent : COLORS.border}`,
        background: active ? accent : COLORS.inputBg,
        color: active ? "#fff" : COLORS.textSub,
        transition: "all 0.15s",
      }}
    >
      {label}
    </button>
  );
}

// ── Bare inline input ─────────────────────────────────────────────────────────
export function RawInput({ placeholder, value, onChange, type = "text" }) {
  return (
    <input
      type={type} placeholder={placeholder} value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%", boxSizing: "border-box",
        background: COLORS.inputBg, border: `1.5px solid ${COLORS.border}`,
        borderRadius: 10, padding: "9px 13px",
        fontSize: 13, color: COLORS.textMain,
        outline: "none", fontFamily: "inherit",
        transition: "border-color 0.15s",
      }}
      onFocus={(e) => (e.target.style.borderColor = COLORS.primary)}
      onBlur={(e)  => (e.target.style.borderColor = COLORS.border)}
    />
  );
}