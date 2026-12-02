// ─────────────────────────────────────────────────────────────
// NFC CARD FLIP PREVIEW
// ─────────────────────────────────────────────────────────────
function NFCCardPreview({ frontImg, backImg, flipped, onFlip }) {
  const Face = ({ img, label, extra }) => (
    <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/20 w-full h-full">
      {img ? (
        <img src={img} alt={label} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 flex flex-col items-center justify-center gap-2">
          <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-white/40 text-xs font-medium tracking-widest uppercase">{label}</span>
        </div>
      )}
      {extra}
    </div>
  );

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="relative cursor-pointer select-none"
        style={{ width: 320, height: 200, perspective: 1000 }}
        onClick={onFlip}
      >
        <div style={{
          width: "100%", height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.65s cubic-bezier(0.4,0.2,0.2,1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          position: "relative",
        }}>
          <div style={{ backfaceVisibility: "hidden", position: "absolute", inset: 0 }}>
            <Face img={frontImg} label="Front"
              extra={
                <div className="absolute bottom-4 right-4 w-8 h-6 rounded border border-amber-400/60 bg-amber-400/10 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full border border-amber-400/80" />
                </div>
              }
            />
          </div>
          <div style={{ backfaceVisibility: "hidden", position: "absolute", inset: 0, transform: "rotateY(180deg)" }}>
            <Face img={backImg} label="Back" />
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-400 tracking-wide">Click card to flip</p>
    </div>
  );
}
export default NFCCardPreview;