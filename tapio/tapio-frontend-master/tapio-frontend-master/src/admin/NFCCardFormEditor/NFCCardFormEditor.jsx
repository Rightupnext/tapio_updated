import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { COLORS, DEFAULT_STATE } from "../../constants/theme";
import FormPanel from "./FormPanel";
import PhoneShell from "./PreviewCard";
import {
  buildFormData,
  formatCardData,
  validateCardData,
} from "../../utils/submitCard";
import {
  createNFCCard,
  fetchNFCCardByRoute,
} from "../../store/slices/nfcCardForm.slice";

// ── Breakpoint hook ───────────────────────────────────────────────────────────
function useBreakpoint() {
  const get = () => {
    const w = window.innerWidth;
    if (w < 640)  return "mobile";
    if (w < 1024) return "tablet";
    if (w < 1280) return "laptop";
    return "xl";
  };
  const [bp, setBp] = useState(get);
  useEffect(() => {
    const handler = () => setBp(get());
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return bp;
}

// ── Submit bar ────────────────────────────────────────────────────────────────
function SubmitBar({ onSubmit, submitting, submitted, errors, bp }) {
  const isMobile = bp === "mobile";
  const isTablet = bp === "tablet";
  const isSmall  = isMobile || isTablet;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isSmall ? "column" : "row",
        alignItems: isSmall ? "stretch" : "center",
        justifyContent: "flex-end",
        gap: 8,
        padding: isSmall ? "10px 16px" : "8px 20px",
        background: "#fff",
        borderBottom: `1px solid ${COLORS.border}`,
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div style={{ flex: 1 }}>
        {errors.length > 0 && (
          <ul style={{ margin: 0, padding: "0 0 0 16px", fontSize: 12, color: "#dc2626" }}>
            {errors.map((e, i) => <li key={i}>{e}</li>)}
          </ul>
        )}
        {submitted && (
          <span style={{ fontSize: 12, color: COLORS.success, fontWeight: 600 }}>
            ✓ Card submitted successfully!
          </span>
        )}
      </div>
      <button
        onClick={onSubmit}
        disabled={submitting}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          padding: "10px 24px",
          borderRadius: 12,
          background: submitting ? "#c4b0f7" : COLORS.primary,
          color: "#fff",
          border: "none",
          fontSize: 13,
          fontWeight: 700,
          cursor: submitting ? "not-allowed" : "pointer",
          boxShadow: "0 2px 10px rgba(116,36,225,0.3)",
          transition: "background 0.2s",
          whiteSpace: "nowrap",
          width: isSmall ? "100%" : "auto",
        }}
      >
        {submitting ? "Saving…" : "Save & Publish Card"}
      </button>
    </div>
  );
}

// ── Preview panel ─────────────────────────────────────────────────────────────
function PreviewPanel({ data, bp }) {
  const socialCount = Object.values(data.social).filter(Boolean).length;
  const isDesktop   = bp === "laptop" || bp === "xl";
  const phoneScale  = bp === "tablet" ? 0.72 : bp === "mobile" ? 0.68 : 1;

  return (
    <div
      style={{
        flex: 1,
        position: isDesktop ? "sticky" : "relative",
        top: isDesktop ? 0 : "auto",
        height: isDesktop ? "100vh" : "auto",
        overflowY: isDesktop ? "auto" : "visible",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: bp === "mobile" ? "20px 12px 32px" : "32px 24px 40px",
        background: bp !== "mobile" ? `${COLORS.primary}04` : "transparent",
      }}
    >
      {/* Decorative blobs — desktop only */}
      {isDesktop && (
        <>
          <div style={{ position: "absolute", top: 40, right: 60, width: 200, height: 200, borderRadius: "50%", background: COLORS.primary, opacity: 0.06, filter: "blur(60px)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: 80, left: 40, width: 140, height: 140, borderRadius: "50%", background: "#9b59d9", opacity: 0.07, filter: "blur(40px)", pointerEvents: "none" }} />
        </>
      )}

      {/* Phone with scale on smaller screens */}
      <div style={{ transform: `scale(${phoneScale})`, transformOrigin: "top center", width: 360, marginBottom: phoneScale < 1 ? `calc((360px * ${phoneScale - 1}))` : 0 }}>
        <PhoneShell data={data} />
      </div>

      {/* Info chips */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 20 }}>
        {[
          `${data.cardStyle[0].toUpperCase() + data.cardStyle.slice(1)} Style`,
          `${data.fontStyle[0].toUpperCase() + data.fontStyle.slice(1)} Font`,
          `${socialCount} Social Link${socialCount !== 1 ? "s" : ""}`,
        ].map((b, i) => (
          <span key={i} style={{ fontSize: 11, fontWeight: 600, padding: "4px 12px", borderRadius: 999, background: COLORS.primaryLight, color: COLORS.primary }}>
            {b}
          </span>
        ))}
      </div>

      {/* JSON preview */}
      <JsonPreview data={data} />
    </div>
  );
}

// ── Collapsible JSON preview ──────────────────────────────────────────────────
function JsonPreview({ data }) {
  const [open, setOpen] = useState(false);
  const payload = formatCardData(data);

  return (
    <div style={{ width: "100%", maxWidth: 320, marginTop: 24 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%", padding: "8px 16px", borderRadius: 10,
          background: open ? COLORS.primaryLight : "#fff",
          border: `1.5px solid ${open ? COLORS.primary : COLORS.border}`,
          color: open ? COLORS.primary : COLORS.textSub,
          fontSize: 12, fontWeight: 700, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          transition: "all 0.15s",
        }}
      >
        <span>📋 Preview Submit Payload</span>
        <span style={{ fontSize: 10, transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s", display: "inline-block" }}>▼</span>
      </button>
      {open && (
        <div style={{ marginTop: 8, background: "#1e1e2e", borderRadius: 12, padding: 16, overflowX: "auto", maxHeight: 340, overflowY: "auto" }}>
          <pre style={{ margin: 0, fontSize: 10, color: "#cdd6f4", lineHeight: 1.6, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {JSON.stringify(payload, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// Main
// ═════════════════════════════════════════════════════════════════════════════
export default function NFCCardFormEditor() {
  const navigate   = useNavigate();
  const dispatch   = useDispatch();
  const route      = useParams();
  const bp         = useBreakpoint();
  const isDesktop  = bp === "laptop" || bp === "xl";

  const [data, setData]           = useState(DEFAULT_STATE);
  const [tab, setTab]             = useState(0);
  const [ytInput, setYtInput]     = useState("");
  const [mapInput, setMapInput]   = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);
  const [errors, setErrors]         = useState([]);
  const { selected: NfcFormData }   = useSelector((state) => state.nfcCardForm);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    if (route?.route) {
      dispatch(fetchNFCCardByRoute({ route: route.route }));
      hasFetched.current = true;
    }
  }, [route?.route]);

  useEffect(() => {
    if (NfcFormData) {
      const apiData  = NfcFormData;
      const BASE_URL = import.meta.env.VITE_API_BASE_URL;
      const makePreview = (path) => (!path ? null : { preview: BASE_URL + path });

      setData((prev) => ({
        ...prev,
        name:        apiData.identity?.fullName    || "",
        firstName:   apiData.identity?.firstName   || "",
        lastName:    apiData.identity?.lastName    || "",
        company:     apiData.identity?.company     || "",
        designation: apiData.identity?.designation || "",
        tagline:     apiData.identity?.tagline     || "",
        about:       apiData.identity?.about       || "",
        phone:       apiData.contact?.phone        || "",
        altPhone:    apiData.contact?.altPhone      || "",
        whatsapp:    apiData.contact?.whatsapp      || "",
        email:       apiData.contact?.email         || "",
        website:     apiData.contact?.website       || "",
        address:     apiData.contact?.address       || "",
        social: {
          instagram: apiData.social?.instagram || "",
          linkedin:  apiData.social?.linkedin  || "",
          twitter:   apiData.social?.twitter   || "",
          facebook:  apiData.social?.facebook  || "",
          youtube:   apiData.social?.youtube   || "",
          github:    apiData.social?.github    || "",
          telegram:  apiData.social?.telegram  || "",
          tiktok:    apiData.social?.tiktok    || "",
          threads:   apiData.social?.threads   || "",
          pinterest: apiData.social?.pinterest || "",
        },
        ytVideos:    apiData.media?.youtubeVideoIds || [],
        maps:        apiData.media?.mapEmbeds       || [],
        accent:      apiData.theme?.accentColor || COLORS.primary,
        cardStyle:   apiData.theme?.cardStyle   || "white",
        fontStyle:   apiData.theme?.fontStyle   || "modern",
        ctas:        apiData.ctas || prev.ctas,
        customLinks: apiData.customLinks || [],
        products: (apiData.products || []).map((p) => ({
          ...p,
          id:  p.id ?? p._id ?? Date.now() + Math.random(),
          img: p.img ? makePreview(p.img) : null,
        })),
        profileImg: makePreview(apiData.images?.profileImg),
        coverImg:   makePreview(apiData.images?.coverImg),
      }));
    }
  }, [NfcFormData]);

  const set = (key, value) => { setData((prev) => ({ ...prev, [key]: value })); setSubmitted(false); };

  const onSocialChange     = (key, val)          => setData((prev) => ({ ...prev, social: { ...prev.social, [key]: val } }));
  const onAddCustomLink    = ()                   => setData((prev) => ({ ...prev, customLinks: [...prev.customLinks, { id: Date.now(), label: "", url: "" }] }));
  const onRemoveCustomLink = (id)                 => setData((prev) => ({ ...prev, customLinks: prev.customLinks.filter((l) => l.id !== id) }));
  const onUpdateCustomLink = (id, field, val)     => setData((prev) => ({ ...prev, customLinks: prev.customLinks.map((l) => l.id === id ? { ...l, [field]: val } : l) }));

  const getYTId = (url) => { const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([^&?/\s]{11})/); return m ? m[1] : null; };
  const onAddYT    = ()  => { const id = getYTId(ytInput); if (id && !data.ytVideos.includes(id)) { set("ytVideos", [...data.ytVideos, id]); setYtInput(""); } };
  const onRemoveYT = (i) => set("ytVideos", data.ytVideos.filter((_, j) => j !== i));

  const onAddMap    = ()  => { if (mapInput.trim()) { set("maps", [...data.maps, mapInput.trim()]); setMapInput(""); } };
  const onRemoveMap = (i) => set("maps", data.maps.filter((_, j) => j !== i));

  const onAddProduct    = ()              => set("products", [...data.products, { id: `${Date.now()}-${Math.random()}`, title: "", desc: "", price: "", url: "", img: null }]);
  const onRemoveProduct = (id)            => set("products", data.products.filter((p) => p.id !== id));
  const onUpdateProduct = (id, field, val) => set("products", data.products.map((p) => p.id === id ? { ...p, [field]: val } : p));

  const onCtaToggle = (key) => setData((prev) => ({ ...prev, ctas: { ...prev.ctas, [key]: !prev.ctas[key] } }));

  // ── Image remove handlers ─────────────────────────────────────────────────
  const onRemoveProfileImg = () => set("profileImg", null);
  const onRemoveCoverImg   = () => set("coverImg",   null);

  const handleSubmit = async () => {
    const { valid, errors: errs } = validateCardData(data);
    if (!valid) { setErrors(errs); return; }
    setErrors([]);
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 900));
      const payload   = formatCardData(data);
      payload.route   = route.route;
      const formData  = buildFormData(payload, data, route.route);
      const res = await dispatch(createNFCCard({ data: formData }));
      if (createNFCCard.rejected.match(res)) {
        const msg =
          typeof res.payload === "string"
            ? res.payload
            : res.payload?.message || res.error?.message || "Failed to save NFC card";
        setErrors([msg]);
        return;
      }
      setSubmitted(true);
      navigate("/published/" + payload.route);
    } catch (err) {
      setErrors([err.message]);
    } finally {
      setSubmitting(false);
    }
  };

  const handlers = {
    tab, setTab,
    ytInput, setYtInput,
    mapInput, setMapInput,
    onSocialChange,
    onAddCustomLink, onRemoveCustomLink, onUpdateCustomLink,
    onAddYT, onRemoveYT,
    onAddMap, onRemoveMap,
    onAddProduct, onRemoveProduct, onUpdateProduct,
    onCtaToggle,
    onRemoveProfileImg,
    onRemoveCoverImg,
  };

  return (
    <div style={{ minHeight: "100vh", background: COLORS.pageBg, display: "flex", flexDirection: "column" }}>
      <SubmitBar onSubmit={handleSubmit} submitting={submitting} submitted={submitted} errors={errors} bp={bp} />

      <div style={{ flex: 1, display: "flex", flexDirection: isDesktop ? "row" : "column" }}>

        {/* Form panel */}
        <div
          style={{
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            ...(isDesktop
              ? { height: "100vh", position: "sticky", top: 0 }
              : { width: "100%" }),
          }}
        >
          <div style={{ flex: 1, overflowY: isDesktop ? "scroll" : "visible", display: "flex", flexDirection: "column" }}>
            <FormPanel data={data} set={set} handlers={handlers} bp={bp} />
          </div>
        </div>

        {/* Preview panel */}
        <PreviewPanel data={data} bp={bp} />
      </div>
    </div>
  );
}