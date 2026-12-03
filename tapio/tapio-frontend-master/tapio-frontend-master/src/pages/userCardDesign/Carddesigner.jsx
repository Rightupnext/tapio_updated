import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { message } from "antd";

import { addToCart }            from "../../store/slices/cart.slice";
import { fetchProductById, fetchProducts } from "../../store/slices/product.slice";

import RouteGeneratorModal      from "../NFCDesigner/RouteGeneratorModal";

import { CARD_COLORS, QR_COLORS, TEXT_COLORS } from "./Colorutils";
import SwatchRow      from "./SwatchRow";
import { FloatInput } from "./UIComponents";
import LiveLogoEditor from "./LiveLogoEditor";
import FrontCard      from "./FrontCard";
import BackCard       from "./BackCard";
import { captureCards } from "./useCardCapture";

/* ═══════════════════════════════════════════════════════════════════
   CardDesigner — Main component
═══════════════════════════════════════════════════════════════════ */
export default function CardDesigner() {
  const navigate   = useNavigate();
  const dispatch   = useDispatch();
  const location   = useLocation();
  const { slug: routeSlug } = useParams();
  const productId  = location.state?.productId;

  const { selected: selectedProduct, list: products } = useSelector(
    (state) => state.products,
  );
  const user = useSelector((state) => state.users.auth.user);

  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById({ id: productId }));
    } else if (!products.length) {
      dispatch(fetchProducts());
    }
  }, [productId, products.length, dispatch]);

  const product =
    (productId && selectedProduct?._id === productId
      ? selectedProduct
      : null) ||
    products.find((p) => p.slug === routeSlug) ||
    selectedProduct;

  /* ── UI state ── */
  const [side,      setSide]      = useState("front");
  const [loading,   setLoading]   = useState(false);
  const [isOpen,    setIsOpen]    = useState(false);

  /* ── Design state ── */
  const [cardColor, setCardColor] = useState("#8b1a1a");
  const [qrColor,   setQrColor]   = useState("#d32f2f");
  const [txtColor,  setTxtColor]  = useState("#ffffff");
  const [title,     setTitle]     = useState("");
  const [subtitle,  setSubtitle]  = useState("");
  const [details,   setDetails]   = useState("");
  const [qrUrl,     setQrUrl]     = useState("https://tapio.cards");

  /* ── Front logo ── */
  const [frontLogoRaw,   setFrontLogoRaw]   = useState(null);
  const [frontLogoFile,  setFrontLogoFile]  = useState(null);
  const [frontLogoPos,   setFrontLogoPos]   = useState({ x: 18, y: 14 });
  const [frontLogoScale, setFrontLogoScale] = useState(0.85);

  /* ── Back logo ── */
  const [backLogoRaw,   setBackLogoRaw]   = useState(null);
  const [backLogoFile,  setBackLogoFile]  = useState(null);
  const [backLogoPos,   setBackLogoPos]   = useState({ x: null, y: null });
  const [backLogoScale, setBackLogoScale] = useState(1);

  /* ── Refs ── */
  const frontFileRef = useRef();
  const backFileRef  = useRef();
  const frontCardRef = useRef();
  const backCardRef  = useRef();

  /* ── File upload handlers ── */
  const handleFrontUpload = (e) => {
    const f = e.target.files[0]; if (!f) return;
    setFrontLogoFile(f);
    setFrontLogoRaw(URL.createObjectURL(f));
    e.target.value = "";
  };
  const handleBackUpload = (e) => {
    const f = e.target.files[0]; if (!f) return;
    setBackLogoFile(f);
    setBackLogoRaw(URL.createObjectURL(f));
    e.target.value = "";
  };

  /* ── Reset ── */
  const resetForm = () => {
    setSide("front"); setCardColor("#8b1a1a"); setQrColor("#d32f2f"); setTxtColor("#ffffff");
    setTitle(""); setSubtitle(""); setDetails(""); setQrUrl("https://tapio.cards");
    setFrontLogoRaw(null); setFrontLogoFile(null); setFrontLogoPos({ x: 18, y: 14 }); setFrontLogoScale(0.85);
    setBackLogoRaw(null);  setBackLogoFile(null);  setBackLogoPos({ x: null, y: null }); setBackLogoScale(1);
    if (frontFileRef.current) frontFileRef.current.value = "";
    if (backFileRef.current)  backFileRef.current.value  = "";
  };

  /* ── Open modal ── */
  const handleOpenModal = () => {
    if (!title.trim()) { message.warning("Please enter at least a title."); return; }
    if (!product?._id) { message.error("Product not found. Please select a card first."); return; }
    if (!user) {
      message.warning("Please login to add your custom card to the cart.");
      navigate("/login");
      return;
    }
    setIsOpen(true);
  };

  /* ── Submit after route confirmed ── */
  const handleRouteConfirm = async (slug, fullUrl) => {
    try {
      if (!title.trim()) { message.warning("Please enter at least a title."); return; }
      if (!product?._id) { message.error("Product not found. Please select a card first."); return; }
      setLoading(true);

      const { frontBlob, backBlob } = await captureCards(frontCardRef, backCardRef, side);

      const trimmedDetails = details.trim();
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedDetails);
      const isPhone = /^[+\d][\d\s()-]{6,}$/.test(trimmedDetails);

      const formData = new FormData();
      formData.append("productId", product._id);
      formData.append("quantity",                1);
      formData.append("route",                   slug);
      formData.append("userDetails[name]",        title);
      formData.append("userDetails[designation]", subtitle);
      formData.append("userDetails[company]",     details);
      formData.append("userDetails[email]",       isEmail ? trimmedDetails : user?.email || "");
      formData.append("userDetails[phone]",       isPhone ? trimmedDetails : user?.phone || "");

      const designData = {
        cardColor, qrColor, txtColor, title, subtitle, details,
        qrUrl: fullUrl, frontLogoPos, frontLogoScale, backLogoPos, backLogoScale,
      };
      formData.append("data", JSON.stringify(designData));

      if (frontBlob)    formData.append("frontImage",    frontBlob,    "front.png");
      if (backBlob)     formData.append("backImage",     backBlob,     "back.png");
      if (frontLogoFile) formData.append("logo",         frontLogoFile);
      if (backLogoFile)  formData.append("backLogoFile", backLogoFile);

      const res = await dispatch(addToCart({ data: formData }));

      if (addToCart.fulfilled.match(res)) {
        message.success("Added to cart ✅");
        resetForm();
        setIsOpen(false);
      } else if (addToCart.rejected.match(res)) {
        message.error(res.payload?.message || "Failed to add to cart ❌");
      }
    } catch (err) {
      console.error(err);
      message.error("Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        .cd-wrap  { min-height: 100vh; background: #f3f4f6; font-family: Inter,sans-serif; padding: 24px 16px; }
        .cd-grid  { display: grid; grid-template-columns: 1fr; gap: 24px; max-width: 1200px; margin: 0 auto; }
        @media (min-width: 768px) {
          .cd-wrap { padding: 40px 24px; }
          .cd-grid { grid-template-columns: 1fr 1fr; align-items: start; gap: 32px; }
          .cd-sticky { position: sticky; top: 40px; }
        }
        .cd-panel  { background: #fff; border-radius: 16px; box-shadow: 0 4px 24px rgba(0,0,0,0.08); padding: 20px; }
        @media (min-width: 480px) { .cd-panel { padding: 24px 28px; } }
        .cd-tabs   { display: flex; gap: 8px; margin-bottom: 20px; }
        .cd-tab    { flex: 1; padding: 10px 0; border-radius: 999px; font-weight: 600; font-size: 14px; cursor: pointer; transition: all .2s; font-family: Inter,sans-serif; border: 1.5px solid #ccc; background: #fff; color: #555; }
        .cd-tab.active { border: none; background: #111; color: #fff; }
        .cd-submit { width: 100%; background: #111; color: #fff; border: none; border-radius: 999px; padding: 14px 0; font-size: 15px; font-weight: 700; cursor: pointer; letter-spacing: .3px; margin-top: 18px; transition: opacity .2s; }
        .cd-submit:hover:not(:disabled) { opacity: .85; }
        .cd-submit:disabled { opacity: .6; cursor: not-allowed; }
        input[type=file]  { display: none; }
        input[type=range] { width: 100%; accent-color: #1976d2; }
        .cd-hint { font-size: 11px; color: #bbb; text-align: center; margin-top: 8px; }
      `}</style>

      <div className="cd-wrap  ">
        <div className="cd-grid">

          {/* ── LEFT: CARD PREVIEW ── */}
          <div className="cd-sticky" style={{ display: "flex", flexDirection: "column", gap: 14 }}>

            {/* Front card (hidden when showing back) */}
            <div ref={frontCardRef} style={side === "front" ? {} : { visibility: "hidden", height: 0, overflow: "hidden" }}>
              <FrontCard
                cardColor={cardColor} qrColor={qrColor} textColor={txtColor}
                title={title} subtitle={subtitle} details={details}
                logoSrc={frontLogoRaw}
                logoPos={frontLogoPos}   setLogoPos={setFrontLogoPos}
                logoScale={frontLogoScale}
                qrUrl={qrUrl}
              />
            </div>

            {/* Back card (hidden when showing front) */}
            <div ref={backCardRef} style={side === "back" ? {} : { visibility: "hidden", height: 0, overflow: "hidden" }}>
              <BackCard
                cardColor={cardColor}
                logoSrc={backLogoRaw}
                logoPos={backLogoPos}   setLogoPos={setBackLogoPos}
                logoScale={backLogoScale}
              />
            </div>

            <p className="cd-hint">Drag logo on card · or use controls below</p>
          </div>

          {/* ── RIGHT: CONTROLS ── */}
          <div className="cd-panel">

            {/* Side tabs */}
            <div className="cd-tabs">
              {["front", "back"].map((s) => (
                <button key={s} className={`cd-tab${side === s ? " active" : ""}`} onClick={() => setSide(s)}>
                  {s === "front" ? "Front Side" : "Back Side"}
                </button>
              ))}
            </div>

            {/* ══ FRONT controls ══ */}
            {side === "front" && (
              <>
                <SwatchRow label="Card color"            colors={CARD_COLORS} selected={cardColor} onSelect={setCardColor} />
                <SwatchRow label="QR border & NFC color" colors={QR_COLORS}   selected={qrColor}   onSelect={setQrColor} />
                <SwatchRow label="Text color"            colors={TEXT_COLORS}  selected={txtColor}  onSelect={setTxtColor} />

                <FloatInput label="Name / Title"  placeholder="Your Name"           value={title}    onChange={(e) => setTitle(e.target.value)} />
                <FloatInput label="Sub Title"     placeholder="Job title / Company" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
                <FloatInput label="More Details"  placeholder="Phone / Email"       value={details}  onChange={(e) => setDetails(e.target.value)} />

                <input ref={frontFileRef} type="file" accept="image/*" onChange={handleFrontUpload} />

                <LiveLogoEditor
                  src={frontLogoRaw}
                  zoom={frontLogoScale}   setZoom={setFrontLogoScale}
                  pos={frontLogoPos}      setPos={setFrontLogoPos}
                  onUpload={() => frontFileRef.current.click()}
                  onRemove={() => { setFrontLogoRaw(null); setFrontLogoFile(null); }}
                  step={6}
                />
              </>
            )}

            {/* ══ BACK controls ══ */}
            {side === "back" && (
              <>
                <SwatchRow label="Card color" colors={CARD_COLORS} selected={cardColor} onSelect={setCardColor} />

                <input ref={backFileRef} type="file" accept="image/*" onChange={handleBackUpload} />

                <LiveLogoEditor
                  src={backLogoRaw}
                  zoom={backLogoScale}    setZoom={setBackLogoScale}
                  pos={backLogoPos.x === null ? { x: 0, y: 0 } : backLogoPos}
                  setPos={(updater) =>
                    setBackLogoPos((p) => {
                      const prev = p.x === null ? { x: 0, y: 0 } : p;
                      return typeof updater === "function" ? updater(prev) : updater;
                    })
                  }
                  onUpload={() => backFileRef.current.click()}
                  onRemove={() => { setBackLogoRaw(null); setBackLogoFile(null); setBackLogoPos({ x: null, y: null }); }}
                  step={6}
                />
              </>
            )}

            <button className="cd-submit" onClick={handleOpenModal} disabled={loading}>
              {loading ? "Please wait…" : "Submit Details"}
            </button>
          </div>
        </div>
      </div>

      <RouteGeneratorModal onClose={() => setIsOpen(false)} isOpen={isOpen} onConfirm={handleRouteConfirm} />
    </>
  );
}