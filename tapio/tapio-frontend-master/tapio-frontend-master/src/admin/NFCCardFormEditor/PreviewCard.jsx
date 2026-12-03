import { COLORS, SOCIAL_PLATFORMS } from "../../constants/theme";
import ICONS from "../../constants/icons";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef } from "react";
import { fetchNFCCardByRoute } from "../../store/slices/nfcCardForm.slice";

// ── Inline icon ───────────────────────────────────────────────────────────────
function PIcon({ name, size = 14, color = "currentColor" }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────
const ctaStyle = (bg, color, borderColor) => ({
  display: "flex", alignItems: "center", gap: 6,
  padding: "7px 14px", borderRadius: 10,
  background: bg, color, border: `1px solid ${borderColor}`,
  fontSize: 12, fontWeight: 700, textDecoration: "none",
  transition: "opacity 0.15s",
});

const chipLabel = (color) => ({
  fontSize: 10, fontWeight: 700, color,
  textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8,
});

// ── Raw data → normalised card shape ─────────────────────────────────────────
// Used when mapping from API/Redux (NfcFormData) to the display shape.
const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const makePreview = (path) => (!path ? null : { preview: BASE_URL + path });

function normaliseApiData(apiData) {
  return {
    firstName:   apiData.identity?.firstName   || "",
    lastName:    apiData.identity?.lastName    || "",
    company:     apiData.identity?.company     || "",
    designation: apiData.identity?.designation || "",
    tagline:     apiData.identity?.tagline     || "",
    about:       apiData.identity?.about       || "",
    phone:       apiData.contact?.phone        || "",
    altPhone:    apiData.contact?.altPhone     || "",
    whatsapp:    apiData.contact?.whatsapp     || "",
    email:       apiData.contact?.email        || "",
    website:     apiData.contact?.website      || "",
    address:     apiData.contact?.address      || "",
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
    accentColor: apiData.theme?.accentColor     || COLORS.primary,
    cardStyle:   apiData.theme?.cardStyle       || "white",
    fontStyle:   apiData.theme?.fontStyle       || "modern",
    ctas:        apiData.ctas                   || {},
    customLinks: apiData.customLinks            || [],
    products: (apiData.products || []).map((p) => ({
      ...p,
      id:  p.id ?? p._id ?? Date.now() + Math.random(),
      img: p.img ? makePreview(p.img) : null,
    })),
    profileImg: makePreview(apiData.images?.profileImg),
    coverImg:   makePreview(apiData.images?.coverImg),
  };
}

// ═════════════════════════════════════════════════════════════════════════════
// METHOD 1 — Prop-based PreviewCard
// Used by: NFCCardFormEditor (WEBVIEW=true) — receives live `data` as a prop
// so changes in the form are instantly reflected in the preview.
// ═════════════════════════════════════════════════════════════════════════════
export function PreviewCard({ data }) {
  // Guard: data may be undefined on first render before state is initialised
  if (!data) return null;

  const {
    accent: dataAccent,
    accentColor,
    cardStyle = "white",
    fontStyle = "modern",
    firstName = "", lastName = "",
    company, designation, tagline, about,
    phone, email, website, address, whatsapp,
    social = {}, products = [], ytVideos = [], maps = [],
    ctas = {}, coverImg, profileImg,
  } = data;

  const accent = dataAccent || accentColor || COLORS.primary;

  return <CardBody {...{
    accent, cardStyle, fontStyle,
    firstName, lastName, company, designation, tagline, about,
    phone, email, website, address, whatsapp,
    social, products, ytVideos, maps, ctas, coverImg, profileImg,
  }} />;
}

// ═════════════════════════════════════════════════════════════════════════════
// METHOD 2 — Route-param + Redux-based PreviewCard
// Used by: Public card view page — fetches its own data via route param,
// no props needed. Ideal for standalone /card/:route pages.
// ═════════════════════════════════════════════════════════════════════════════
export function PreviewCardByRoute() {
  const dispatch   = useDispatch();
  const { route }  = useParams();
  const hasFetched = useRef(false);

  // Fetch once on mount
  useEffect(() => {
    if (hasFetched.current || !route) return;
    dispatch(fetchNFCCardByRoute({ route }));
    hasFetched.current = true;
  }, [route]);

  // Pull from Redux store
  const NfcFormData = useSelector((state) => state.nfcCardForm.selected);

  if (!NfcFormData) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f9fafb" }}>
        <div style={{ fontSize: 14, color: COLORS.textSub }}>Loading card…</div>
      </div>
    );
  }

  // Normalise raw API shape → display shape
  const d = normaliseApiData(NfcFormData);

  return (
    <div style={{ minHeight: "100vh", background: d.cardStyle === "solid" ? d.accentColor : "#fff" }}>
      <CardBody
        accent={d.accentColor}
        cardStyle={d.cardStyle}
        fontStyle={d.fontStyle}
        firstName={d.firstName}
        lastName={d.lastName}
        company={d.company}
        designation={d.designation}
        tagline={d.tagline}
        about={d.about}
        phone={d.phone}
        email={d.email}
        website={d.website}
        address={d.address}
        whatsapp={d.whatsapp}
        social={d.social}
        products={d.products}
        ytVideos={d.ytVideos}
        maps={d.maps}
        ctas={d.ctas}
        coverImg={d.coverImg}
        profileImg={d.profileImg}
      />
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// Shared card UI — used by BOTH methods above.
// Accepts flat props so neither method imposes its data shape on the other.
// ═════════════════════════════════════════════════════════════════════════════
function CardBody({
  accent, cardStyle, fontStyle,
  firstName, lastName, company, designation, tagline, about,
  phone, email, website, address, whatsapp,
  social, products, ytVideos, maps, ctas, coverImg, profileImg,
}) {
  const isSolid    = cardStyle === "solid";
  const isGradient = cardStyle === "gradient";
  const fullName   = `${firstName} ${lastName}`.trim();

  const cardBg   = isSolid ? accent : isGradient ? undefined : "#ffffff";
  const bgImage  = isGradient ? `linear-gradient(135deg, ${accent}18, #fff)` : undefined;
  const textMain = isSolid ? "#ffffff"  : COLORS.textMain;
  const textSub  = isSolid ? "#e9d8ff" : COLORS.textSub;
  const textMute = isSolid ? "#c4b0ff" : COLORS.textMuted;
  const infoBg   = isSolid ? "rgba(255,255,255,0.13)" : "#f9fafb";
  const infoB    = isSolid ? "rgba(255,255,255,0.18)" : COLORS.borderLight;
  const font     = fontStyle === "serif" ? "Georgia,serif"
                 : fontStyle === "mono"  ? "'Courier New',monospace"
                 : "system-ui,-apple-system,sans-serif";

  const activeSocials = SOCIAL_PLATFORMS.filter((s) => social?.[s.key]);

  return (
    <div style={{
      background: cardBg, backgroundImage: bgImage, borderRadius: 24,
      overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.1)", fontFamily: font,
      border: `1px solid ${isSolid ? "transparent" : COLORS.borderLight}`,
    }}>

      {/* Banner */}
      <div style={{ position: "relative", height: 110, background: coverImg ? undefined : `linear-gradient(135deg, ${accent}, ${accent}bb)` }}>
        {coverImg?.preview && <img src={coverImg.preview} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.2))" }} />
        {/* Avatar */}
        <div style={{ position: "absolute", bottom: -36, left: "50%", transform: "translateX(-50%)" }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", border: "4px solid #fff", boxShadow: "0 4px 16px rgba(0,0,0,0.18)", overflow: "hidden" }}>
            {profileImg?.preview
              ? <img src={profileImg.preview} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              : <div style={{ width: "100%", height: "100%", background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, color: "#fff" }}>
                  {firstName?.[0] || "?"}
                </div>
            }
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "44px 20px 20px", display: "flex", flexDirection: "column", gap: 14 }}>

        {/* Name block */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: textMain }}>{fullName || "Your Name"}</div>
          <div style={{ fontSize: 12, fontWeight: 600, color: accent, marginTop: 3 }}>{designation || "Your Role"}</div>
          {company  && <div style={{ fontSize: 11, color: textSub,  marginTop: 2 }}>{company}</div>}
          {tagline  && <div style={{ fontSize: 11, color: textMute, marginTop: 6, fontStyle: "italic" }}>"{tagline}"</div>}
          {about    && <div style={{ fontSize: 11, color: textSub,  marginTop: 8, lineHeight: 1.6 }}>{about}</div>}
        </div>

        {/* Contact */}
        {(phone || email || website || address) && (
          <div style={{ background: infoBg, border: `1px solid ${infoB}`, borderRadius: 14, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
            {[{ n: "phone", v: phone }, { n: "mail", v: email }, { n: "globe", v: website }, { n: "map", v: address }]
              .filter((r) => r.v)
              .map((r, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <PIcon name={r.n} size={13} color={accent} />
                  <span style={{ fontSize: 12, color: textSub, lineHeight: 1.5 }}>{r.v}</span>
                </div>
              ))}
          </div>
        )}

        {/* Social icons */}
        {activeSocials.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
            {activeSocials.map((s) => (
              <a key={s.key} href={social[s.key]} target="_blank" rel="noreferrer"
                style={{ width: 34, height: 34, borderRadius: 10, background: `${s.color}15`, border: `1px solid ${s.color}25`, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "transform 0.15s" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.12)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
                <PIcon name={s.key} size={15} color={s.color} />
              </a>
            ))}
          </div>
        )}

        {/* CTA Buttons */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
          {ctas.callNow && phone && (
            <a href={`tel:${phone}`} style={ctaStyle(accent, "#fff", accent)}>
              <PIcon name="phone" size={12} color="#fff" /> Call
            </a>
          )}
          {ctas.whatsapp && whatsapp && (
            <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" style={ctaStyle("#22c55e", "#fff", "#22c55e")}>
              <PIcon name="whatsapp" size={12} color="#fff" /> WhatsApp
            </a>
          )}
          {ctas.sendEmail && email && (
            <a href={`mailto:${email}`} style={{ ...ctaStyle(`${accent}18`, accent, `${accent}35`), color: accent }}>
              <PIcon name="mail" size={12} color={accent} /> Email
            </a>
          )}
          {ctas.openWebsite && website && (
            <a href={website} target="_blank" rel="noreferrer" style={ctaStyle("#f3f4f6", COLORS.textSub, COLORS.border)}>
              <PIcon name="globe" size={12} color={COLORS.textSub} /> Website
            </a>
          )}
        </div>

        {/* Products */}
        {products?.some((p) => p.title) && (
          <div>
            <div style={chipLabel(textMute)}>Services</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {products.filter((p) => p.title).map((p) => (
                <Link to={p.url} target="_blank" key={p.id}>
                  <div style={{ display: "flex", gap: 10, background: infoBg, border: `1px solid ${infoB}`, borderRadius: 12, padding: 10 }}>
                    {p.img?.preview && <img src={p.img.preview} alt="" style={{ width: 46, height: 46, borderRadius: 8, objectFit: "cover", flexShrink: 0 }} />}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: textMain, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.title}</div>
                      {p.desc  && <div style={{ fontSize: 11, color: textSub,  marginTop: 2, lineHeight: 1.4 }}>{p.desc.substring(0, 80)}</div>}
                      {p.price && <div style={{ fontSize: 12, fontWeight: 700, color: accent, marginTop: 4 }}>{p.price}</div>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* YouTube */}
        {ytVideos?.length > 0 && (
          <div>
            <div style={chipLabel(textMute)}>Videos</div>
            {ytVideos.map((id) => (
              <div key={id} style={{ borderRadius: 12, overflow: "hidden", aspectRatio: "16/9", marginBottom: 8 }}>
                <iframe src={`https://www.youtube.com/embed/${id}`} style={{ width: "100%", height: "100%", border: "none" }} allowFullScreen title={id} />
              </div>
            ))}
          </div>
        )}

        {/* Maps */}
        {maps?.length > 0 && (
          <div>
            <div style={chipLabel(textMute)}>Location</div>
            {maps.map((m, i) => (
              <div key={i} style={{ borderRadius: 12, overflow: "hidden", height: 120, marginBottom: 8 }}>
                {m.includes("<iframe")
                  ? <div dangerouslySetInnerHTML={{ __html: m.replace(/width="[^"]*"/, 'width="100%"').replace(/height="[^"]*"/, 'height="100%"') }} style={{ width: "100%", height: "100%" }} />
                  : <iframe src={m} style={{ width: "100%", height: "100%", border: "none" }} allowFullScreen title={`map-${i}`} />
                }
              </div>
            ))}
          </div>
        )}

        {/* Save contact */}
        {ctas.saveContact && (
          <button style={{ width: "100%", padding: 10, borderRadius: 14, border: `2px solid ${accent}`, background: "transparent", color: accent, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <PIcon name="save" size={13} color={accent} /> Save Contact
          </button>
        )}
      </div>
    </div>
  );
}

// ── Phone shell ───────────────────────────────────────────────────────────────
// Always uses prop-based PreviewCard (for the editor preview).
export default function PhoneShell({ data }) {
  const isSolid  = data.cardStyle === "solid";
  const screenBg = isSolid ? data.accentColor : "#fff";

  return (
    <div style={{ position: "relative", width: 360 }}>
      {/* Status bar */}
      <div style={{ position: "absolute", top: 8, left: 0, right: 0, zIndex: 20, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px" }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: isSolid ? "#fff" : "#374151" }}>9:41</span>
        <div style={{ width: 80, height: 18, borderRadius: 999, background: "#111" }} />
        <div style={{ display: "flex", gap: 2, alignItems: "flex-end" }}>
          {[10, 14, 18].map((h, i) => (
            <div key={i} style={{ width: 3, height: h, borderRadius: 2, background: isSolid ? "#fff" : "#374151" }} />
          ))}
        </div>
      </div>

      {/* Frame */}
      <div style={{ borderRadius: 44, border: "6px solid #1f2937", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.18)", position: "relative" }}>
        <div style={{ overflowY: "auto", maxHeight: 640, background: screenBg }}>
          <div style={{ paddingTop: 36 }}>
            <PreviewCard data={data} />
          </div>
        </div>
      </div>

      {/* Side buttons */}
      <div style={{ position: "absolute", top: 80,  left:  -6, width: 5, height: 30, background: "#374151", borderRadius: "3px 0 0 3px" }} />
      <div style={{ position: "absolute", top: 120, left:  -6, width: 5, height: 48, background: "#374151", borderRadius: "3px 0 0 3px" }} />
      <div style={{ position: "absolute", top: 80,  right: -6, width: 5, height: 60, background: "#374151", borderRadius: "0 3px 3px 0" }} />

      {/* Home bar */}
      <div style={{ textAlign: "center", marginTop: 12 }}>
        <div style={{ display: "inline-block", width: 90, height: 4, borderRadius: 2, background: "#1f2937" }} />
      </div>
    </div>
  );
}