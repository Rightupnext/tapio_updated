import { useState } from "react";
import { useDispatch } from "react-redux";
import { bulkUploadOrder } from "../../../store/slices/bulkOrderSlice";

// ─────────────────────────────────────────────────────────────
// SINGLE CARD MODAL
// ─────────────────────────────────────────────────────────────
function SingleCardModal({
  qty,
  frontFile,
  backFile,
  onClose,
  onSuccess,
  setFrontFile,
  setBackFile,
  setFrontImg,
  setBackImg,
  setQty,
}) {
  const dispatch = useDispatch();
  const [route, setRoute] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");

  // ── Data payload ──────────────────────────────────────────
  const buildPayload = () => ({
    type: "single",
    qty,
    route,
    front: frontFile?.name,
    back: backFile?.name,
  });

  // ── Submit handler ─────────────────────────────────────────
  const handleSubmitSingle = async () => {
    if (!frontFile || !backFile) return;

    const formData = new FormData();
    formData.append("type", "single");
    formData.append("qty", 1);
    formData.append("front", frontFile);
    formData.append("back", backFile);

    // Add card data if any
    formData.append(
      "cards",
      JSON.stringify([
        {
          route: route.trim(),
          // ...any other fields
        },
      ]),
    );

    try {
      const res = await dispatch(bulkUploadOrder({ data: formData }));

      if (res.meta.requestStatus === "fulfilled") {
        setStatus("success");

        setTimeout(() => {
          // Reset all modal states
          if (typeof setFrontFile === "function") setFrontFile(null);
          if (typeof setBackFile === "function") setBackFile(null);
          if (typeof setFrontImg === "function") setFrontImg(null);
          if (typeof setBackImg === "function") setBackImg(null);
          if (typeof setQty === "function") setQty(1);

          // Reset internal modal states
          setRawRows([]);
          setRows([]);
          setColumns([]);
          setMapping({});
          setFileName("");
          setTab("upload");
          setStatus("idle");
          setError("");
          setDragOver(false);

          onSuccess?.();
          onClose?.();
        }, 1500);
      } else {
        throw new Error(res.payload || "Upload failed");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-200 text-xs font-semibold tracking-widest uppercase mb-0.5">
                Single Card
              </p>
              <h2 className="text-white font-bold text-xl">Generate Route</h2>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        <div className="px-6 py-6 flex flex-col gap-5">
          {/* Qty badge */}
          <div className="flex items-center gap-3 bg-indigo-50 rounded-2xl px-4 py-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
              {qty}
            </div>
            <span className="text-slate-600 text-sm font-medium">
              card{qty > 1 ? "s" : ""} will be generated
            </span>
          </div>

          {/* Route input */}
          <div>
            <label className="block text-xs font-bold text-slate-500 tracking-widest uppercase mb-2">
              Card Route
            </label>
            <div className="flex items-center rounded-2xl border-2 border-slate-200 focus-within:border-indigo-400 transition-colors overflow-hidden bg-slate-50">
              <span className="pl-4 text-slate-400 text-sm font-medium select-none">
                /card/
              </span>
              <input
                type="text"
                value={route}
                onChange={(e) =>
                  setRoute(
                    e.target.value.replace(/[^a-z0-9-_]/gi, "").toLowerCase(),
                  )
                }
                placeholder="your-name"
                className="flex-1 bg-transparent py-3 pr-4 text-slate-800 text-sm font-semibold outline-none placeholder:text-slate-300"
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Lowercase letters, numbers, hyphens only
            </p>
          </div>

          {/* URL preview */}
          {route && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl px-4 py-3">
              <p className="text-xs text-emerald-600 font-semibold mb-0.5">
                Generated URL
              </p>
              <p className="text-sm font-bold text-emerald-700 break-all">
                {import.meta.env.VITE_API_BASE_URL}/card/{route}
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3 text-red-700 text-sm font-semibold">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl border-2 border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmitSingle}
              disabled={
                !route.trim() || status === "loading" || status === "success"
              }
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold text-sm shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "loading"
                ? "Submitting…"
                : status === "success"
                  ? "✓ Created!"
                  : "Generate Card"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default SingleCardModal;
