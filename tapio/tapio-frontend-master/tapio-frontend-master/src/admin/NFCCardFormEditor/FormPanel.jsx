import { COLORS, TABS, SOCIAL_PLATFORMS, PRESET_COLORS } from "../../constants/theme";
import { FInput, SocialRow, ImageUploader, SectionHead, TogglePill, StyleBtn, RawInput, Icon } from "./UI";

// ── Tab panels ────────────────────────────────────────────────────────────────

function TabBasicInfo({ data, set, bp }) {
  const isMobile = bp === "mobile";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <SectionHead title="Identity" />
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 12 }}>
        <FInput label="First Name" required placeholder="Priya"  value={data.firstName} onChange={(v) => set("firstName", v)} />
        <FInput label="Last Name"          placeholder="Sharma"  value={data.lastName}  onChange={(v) => set("lastName", v)} />
      </div>
      <FInput label="Company / Brand"    placeholder="PixelForge Agency"       value={data.company}     onChange={(v) => set("company", v)} />
      <FInput label="Designation / Role" placeholder="Brand Strategist"        value={data.designation} onChange={(v) => set("designation", v)} />
      <FInput label="Tagline"            placeholder="Your memorable one-liner…" value={data.tagline}   onChange={(v) => set("tagline", v)} />
      <FInput label="About / Bio" placeholder="Tell your story…" value={data.about} onChange={(v) => set("about", v)} textarea />
    </div>
  );
}

function TabContact({ data, set }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <SectionHead title="Phone Numbers" />
      <FInput label="Primary Phone"  required type="tel" placeholder="+91 98200 11223" value={data.phone}    onChange={(v) => set("phone", v)} />
      <FInput label="Alternate Phone"         type="tel" placeholder="+91 98200 00000" value={data.altPhone} onChange={(v) => set("altPhone", v)} />
      <FInput label="WhatsApp Number"         type="tel" placeholder="+91 98200 11223" value={data.whatsapp} onChange={(v) => set("whatsapp", v)} />
      <SectionHead title="Digital" />
      <FInput label="Email"   required type="email" placeholder="you@domain.com"       value={data.email}   onChange={(v) => set("email", v)} />
      <FInput label="Website"          type="url"   placeholder="https://yoursite.com" value={data.website} onChange={(v) => set("website", v)} />
      <SectionHead title="Address" />
      <FInput label="Full Address" placeholder="Street, City, State, PIN" value={data.address} onChange={(v) => set("address", v)} textarea />
    </div>
  );
}

function TabSocial({ data, set, onSocialChange, customLinks, onAddCustomLink, onRemoveCustomLink, onUpdateCustomLink }) {
  return (
    <div>
      <SectionHead title="Social Profiles" />
      {SOCIAL_PLATFORMS.map((s) => (
        <SocialRow key={s.key} iconName={s.key} label={s.label} value={data.social[s.key]} onChange={(v) => onSocialChange(s.key, v)} />
      ))}
      <SectionHead title="Custom Links" />
      {customLinks.map((l) => (
        <div key={l.id} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 10 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
            <RawInput placeholder="Label (e.g. Portfolio)" value={l.label} onChange={(v) => onUpdateCustomLink(l.id, "label", v)} />
            <RawInput placeholder="https://..." value={l.url} onChange={(v) => onUpdateCustomLink(l.id, "url", v)} type="url" />
          </div>
          <button onClick={() => onRemoveCustomLink(l.id)} style={{ marginTop: 6, background: "none", border: "none", cursor: "pointer" }}>
            <Icon name="trash" size={15} color={COLORS.danger} />
          </button>
        </div>
      ))}
      <button onClick={onAddCustomLink} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", color: COLORS.primary, fontSize: 13, fontWeight: 700, cursor: "pointer", marginTop: 4 }}>
        <Icon name="plus" size={15} color={COLORS.primary} /> Add Custom Link
      </button>
    </div>
  );
}

function TabMedia({ data, set, ytInput, setYtInput, onAddYT, onRemoveYT, mapInput, setMapInput, onAddMap, onRemoveMap, onRemoveProfileImg, onRemoveCoverImg }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <SectionHead title="Profile Images" />

      {/* Profile image with remove */}
      <ImageUploader
        label="Profile Photo"
        hint="JPG/PNG · 200×200px · Max 1MB"
        value={data.profileImg}
        onChange={(v) => set("profileImg", v)}
        onRemove={onRemoveProfileImg}
      />

      {/* Cover image with remove */}
      <ImageUploader
        label="Cover Banner"
        hint="JPG/PNG · 1200×400px · Max 1MB"
        value={data.coverImg}
        onChange={(v) => set("coverImg", v)}
        onRemove={onRemoveCoverImg}
      />

      <SectionHead title="YouTube Videos" />
      <div style={{ display: "flex", gap: 8 }}>
        <RawInput placeholder="Paste YouTube URL…" value={ytInput} onChange={setYtInput} />
        <button onClick={onAddYT} style={addBtnStyle}>Add</button>
      </div>
      {data.ytVideos.map((id, i) => (
        <div key={id} style={listRowStyle}>
          <img src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`} alt="" style={{ width: 64, height: 40, borderRadius: 8, objectFit: "cover" }} />
          <span style={{ flex: 1, fontSize: 12, color: COLORS.textSub, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>youtu.be/{id}</span>
          <button onClick={() => onRemoveYT(i)} style={iconBtnStyle}><Icon name="trash" size={14} color={COLORS.danger} /></button>
        </div>
      ))}

      <SectionHead title="Google Maps" />
      <div style={{ display: "flex", gap: 8 }}>
        <RawInput placeholder="Maps URL or iframe embed code…" value={mapInput} onChange={setMapInput} />
        <button onClick={onAddMap} style={addBtnStyle}>Add</button>
      </div>
      {data.maps.map((m, i) => (
        <div key={i} style={listRowStyle}>
          <Icon name="map" size={14} color={COLORS.primary} />
          <span style={{ flex: 1, fontSize: 12, color: COLORS.textMuted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.substring(0, 50)}…</span>
          <button onClick={() => onRemoveMap(i)} style={iconBtnStyle}><Icon name="trash" size={14} color={COLORS.danger} /></button>
        </div>
      ))}
    </div>
  );
}

function TabLinks({ data, set, onAddProduct, onRemoveProduct, onUpdateProduct, bp }) {
  const isMobile = bp === "mobile";
  return (
    <div>
      <SectionHead title="Products / Services" />
      {data.products.map((p, i) => (
        <div key={p.id} style={{ background: "#fff", border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: isMobile ? 12 : 16, marginBottom: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.primary, textTransform: "uppercase", letterSpacing: "0.12em" }}>Item {i + 1}</span>
            {data.products.length > 1 && (
              <button onClick={() => onRemoveProduct(p.id)} style={iconBtnStyle}><Icon name="trash" size={14} color={COLORS.danger} /></button>
            )}
          </div>
          <ImageUploader hint="Product image" value={p.img} onChange={(v) => onUpdateProduct(p.id, "img", v)} onRemove={() => onUpdateProduct(p.id, "img", null)} />
          <div style={{ height: 8 }} />
          <RawInput placeholder="Title / Service Name" value={p.title} onChange={(v) => onUpdateProduct(p.id, "title", v)} />
          <div style={{ height: 8 }} />
          <textarea
            placeholder="Short description…" rows={2} value={p.desc}
            onChange={(e) => onUpdateProduct(p.id, "desc", e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", background: COLORS.inputBg, border: `1.5px solid ${COLORS.border}`, borderRadius: 10, padding: "9px 13px", fontSize: 13, color: COLORS.textMain, outline: "none", resize: "none", fontFamily: "inherit" }}
            onFocus={(e) => (e.target.style.borderColor = COLORS.primary)}
            onBlur={(e)  => (e.target.style.borderColor = COLORS.border)}
          />
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 8, marginTop: 8 }}>
            <RawInput placeholder="Price (e.g. ₹999)"   value={p.price} onChange={(v) => onUpdateProduct(p.id, "price", v)} />
            <RawInput placeholder="Link URL" type="url" value={p.url}   onChange={(v) => onUpdateProduct(p.id, "url",   v)} />
          </div>
        </div>
      ))}
      <button onClick={onAddProduct} style={{ width: "100%", padding: 12, border: `2px dashed ${COLORS.primary}50`, borderRadius: 14, background: "transparent", color: COLORS.primary, fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <Icon name="plus" size={15} color={COLORS.primary} /> Add Product / Service
      </button>
    </div>
  );
}

function TabSettings({ data, set, onCtaToggle, bp }) {
  const isMobile = bp === "mobile";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <SectionHead title="Call-To-Action Buttons" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {[["saveContact","Save Contact"],["callNow","Call Now"],["whatsapp","WhatsApp"],["sendEmail","Email"],["openWebsite","Website"]].map(([k, l]) => (
          <TogglePill key={k} label={l} on={data.ctas[k]} onClick={() => onCtaToggle(k)} />
        ))}
      </div>

      <SectionHead title="Theme & Appearance" />
      <div style={{ background: "#fff", borderRadius: 16, border: `1px solid ${COLORS.border}`, padding: isMobile ? 14 : 18, display: "flex", flexDirection: "column", gap: 18 }}>
        {/* Color picker */}
        <div>
          <div style={labelStyle}>Primary Color</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <input type="color" value={data.accent} onChange={(e) => set("accent", e.target.value)}
              style={{ width: 40, height: 40, borderRadius: 10, border: `1.5px solid ${COLORS.border}`, cursor: "pointer", padding: 2 }} />
            <span style={{ fontSize: 12, fontFamily: "monospace", color: COLORS.textMuted }}>{data.accent}</span>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {PRESET_COLORS.map((c) => (
                <button key={c} onClick={() => set("accent", c)}
                  style={{ width: 22, height: 22, borderRadius: "50%", background: c, border: `2.5px solid ${data.accent === c ? "#111" : "transparent"}`, cursor: "pointer", padding: 0, transition: "transform 0.12s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.2)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Card Style */}
        <div>
          <div style={labelStyle}>Card Style</div>
          <div style={{ display: "flex", gap: 8, flexWrap: isMobile ? "wrap" : "nowrap" }}>
            {[["white","White"],["gradient","Gradient"],["solid","Solid Color"]].map(([s, l]) => (
              <StyleBtn key={s} label={l} active={data.cardStyle === s} accent={data.accent} onClick={() => set("cardStyle", s)} />
            ))}
          </div>
        </div>

        {/* Font Style */}
        <div>
          <div style={labelStyle}>Font Style</div>
          <div style={{ display: "flex", gap: 8, flexWrap: isMobile ? "wrap" : "nowrap" }}>
            {[["modern","Modern"],["serif","Serif"],["mono","Mono"]].map(([f, l]) => (
              <StyleBtn key={f} label={l} active={data.fontStyle === f} accent={data.accent} onClick={() => set("fontStyle", f)} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Shared micro-styles ───────────────────────────────────────────────────────
const addBtnStyle = { padding: "9px 16px", background: COLORS.primary, color: "#fff", border: "none", borderRadius: 10, fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" };
const listRowStyle = { display: "flex", alignItems: "center", gap: 10, background: "#f9fafb", border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 8 };
const iconBtnStyle = { background: "none", border: "none", cursor: "pointer", color: COLORS.danger, padding: 0 };
const labelStyle   = { fontSize: 11, fontWeight: 700, color: COLORS.textSub, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 };

// ── FormPanel ─────────────────────────────────────────────────────────────────
export default function FormPanel({ data, set, handlers, bp }) {
  const { tab, setTab, ytInput, setYtInput, mapInput, setMapInput, ...h } = handlers;

  const isMobile  = bp === "mobile";
  const isTablet  = bp === "tablet";
  const isLaptop  = bp === "laptop";

  // Width per breakpoint: mobile = full, tablet = full, laptop = 480, xl = 560
  const panelWidth = isMobile || isTablet ? "100%" : isLaptop ? 480 : 560;

  const panels = [
    <TabBasicInfo data={data} set={set} bp={bp} />,
    <TabContact   data={data} set={set} />,
    <TabSocial
      data={data} set={set}
      onSocialChange={h.onSocialChange}
      customLinks={data.customLinks}
      onAddCustomLink={h.onAddCustomLink}
      onRemoveCustomLink={h.onRemoveCustomLink}
      onUpdateCustomLink={h.onUpdateCustomLink}
    />,
    <TabMedia
      data={data} set={set}
      ytInput={ytInput} setYtInput={setYtInput}
      onAddYT={h.onAddYT} onRemoveYT={h.onRemoveYT}
      mapInput={mapInput} setMapInput={setMapInput}
      onAddMap={h.onAddMap} onRemoveMap={h.onRemoveMap}
      onRemoveProfileImg={h.onRemoveProfileImg}
      onRemoveCoverImg={h.onRemoveCoverImg}
    />,
    <TabLinks
      data={data}
      onAddProduct={h.onAddProduct}
      onRemoveProduct={h.onRemoveProduct}
      onUpdateProduct={h.onUpdateProduct}
      bp={bp}
    />,
    <TabSettings data={data} set={set} onCtaToggle={h.onCtaToggle} bp={bp} />,
  ];

  return (
    <div
      style={{
        width: panelWidth,
        flexShrink: 0,
        background: "#fff",
        borderRight: isMobile || isTablet ? "none" : `1px solid ${COLORS.border}`,
        borderBottom: isMobile || isTablet ? `1px solid ${COLORS.border}` : "none",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Tab bar */}
      <div
        style={{
          display: "flex",
          overflowX: "auto",
          borderBottom: `1px solid ${COLORS.borderLight}`,
          padding: isMobile ? "8px 10px 0" : "10px 16px 0",
          gap: 4,
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "#fff",
          // hide scrollbar visually but keep it functional
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {TABS.map((t, i) => (
          <button
            key={t.label}
            onClick={() => setTab(i)}
            style={{
              flexShrink: 0,
              padding: isMobile ? "7px 10px" : "8px 14px",
              borderRadius: "10px 10px 0 0",
              fontSize: isMobile ? 11 : 12,
              fontWeight: 700,
              whiteSpace: "nowrap",
              cursor: "pointer",
              border: "none",
              borderBottom: tab === i ? `2.5px solid ${COLORS.primary}` : "2.5px solid transparent",
              background: tab === i ? COLORS.primaryLight : "transparent",
              color: tab === i ? COLORS.primary : COLORS.textMuted,
              transition: "all 0.15s",
            }}
          >
            {isMobile ? t.icon ?? t.label : t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingTop: 14,
          background: COLORS.pageBg,
        }}
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            border: `1px solid ${COLORS.border}`,
            padding: isMobile ? 14 : 20,
            margin: isMobile ? "0 10px 14px" : "0 16px 16px",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          {panels[tab]}
        </div>
      </div>
    </div>
  );
}