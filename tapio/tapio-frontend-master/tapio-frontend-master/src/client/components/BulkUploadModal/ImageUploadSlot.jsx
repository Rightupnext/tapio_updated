import { useRef } from "react";

// ─────────────────────────────────────────────────────────────
// IMAGE UPLOAD SLOT
// ─────────────────────────────────────────────────────────────
function ImageUploadSlot({ label, img, onChange, accent = "indigo" }) {
  const ref = useRef();
  const colors = {
    indigo: "border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-600",
    amber:  "border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-600",
  };

  return (
    <div
      onClick={() => ref.current.click()}
      className={`relative flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed cursor-pointer transition-all h-32 ${colors[accent]} ${img ? "border-solid" : ""}`}
    >
      <input
        ref={ref}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files[0];
          if (!file) return;
          onChange(URL.createObjectURL(file), file);
        }}
      />
      {img ? (
        <>
          <img src={img} alt={label} className="absolute inset-0 w-full h-full object-cover rounded-2xl opacity-80" />
          <div className="relative z-10 bg-white/80 backdrop-blur-sm rounded-xl px-3 py-1 text-xs font-semibold text-slate-700">
            ✓ {label} uploaded
          </div>
        </>
      ) : (
        <>
          <svg className="w-6 h-6 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs font-semibold tracking-wide">{label}</span>
          <span className="text-xs opacity-50">Click to upload</span>
        </>
      )}
    </div>
  );
}
export default ImageUploadSlot;