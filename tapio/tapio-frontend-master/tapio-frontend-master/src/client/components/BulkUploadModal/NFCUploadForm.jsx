import { useState } from "react";
import  NFCCardPreview   from "./NFCCardPreview";
import  ImageUploadSlot  from "./ImageUploadSlot";
import  QuantitySelector  from "./QuantitySelector";
import  SingleCardModal  from "./SingleCardModal";
import  BulkUploadModal  from "./BulkUploadModal";

// ═════════════════════════════════════════════════════════════════════════════
// MAIN PAGE
// ═════════════════════════════════════════════════════════════════════════════
export default function NFCUploadForm() {
  const [frontImg,  setFrontImg]  = useState(null);
  const [frontFile, setFrontFile] = useState(null);
  const [backImg,   setBackImg]   = useState(null);
  const [backFile,  setBackFile]  = useState(null);
  const [flipped,   setFlipped]   = useState(false);
  const [qty,       setQty]       = useState(1);
  const [modal,     setModal]     = useState(null); // null | "single" | "bulk"

  const bothUploaded = !!(frontImg && backImg);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 flex items-center justify-center p-4 md:p-8">
      {/* Decorative blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-indigo-100/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-violet-100/30 blur-3xl" />
      </div>

      <div className="relative w-full max-w-5xl">
        {/* Header */}
        {/* <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-4">
            <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            <span className="text-indigo-600 text-xs font-bold tracking-widest uppercase">NFC Card Studio</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Upload Your<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              NFC Card Design
            </span>
          </h1>
          <p className="text-slate-500 mt-3 text-base max-w-md mx-auto">
            Upload front &amp; back designs, set quantity, then import any spreadsheet — no required fields.
          </p>
        </div> */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* ── Left: Preview ── */}
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-100/80 border border-slate-100 overflow-hidden">
            <div className="px-6 pt-6 pb-4 border-b border-slate-50">
              <h2 className="font-bold text-slate-800 text-lg">Card Preview</h2>
              <p className="text-slate-400 text-xs mt-0.5">Upload images below to see your card</p>
            </div>
            <div className="flex items-center justify-center py-8 bg-gradient-to-b from-slate-50/50 to-white">
              <NFCCardPreview
                frontImg={frontImg}
                backImg={backImg}
                flipped={flipped}
                onFlip={() => setFlipped((f) => !f)}
              />
            </div>
            <div className="px-6 pb-6 grid grid-cols-2 gap-3">
              <ImageUploadSlot
                label="Front Side"
                img={frontImg}
                accent="indigo"
                onChange={(url, file) => { setFrontImg(url); setFrontFile(file); setFlipped(false); }}
              />
              <ImageUploadSlot
                label="Back Side"
                img={backImg}
                accent="amber"
                onChange={(url, file) => { setBackImg(url); setBackFile(file); setFlipped(true); }}
              />
            </div>
            <div className="mx-6 mb-6 rounded-2xl bg-slate-50 border border-slate-100 px-4 py-3 flex items-center justify-between">
              <div className="flex gap-3">
                {[{ label: "Front", done: !!frontImg }, { label: "Back", done: !!backImg }].map(({ label, done }) => (
                  <div key={label} className={`flex items-center gap-1.5 text-xs font-semibold ${done ? "text-emerald-600" : "text-slate-400"}`}>
                    <div className={`w-2 h-2 rounded-full ${done ? "bg-emerald-500" : "bg-slate-300"}`} />
                    {label}
                  </div>
                ))}
              </div>
              <span className="text-xs text-slate-400">
                {bothUploaded ? "✓ Both sides ready" : "Upload both sides to continue"}
              </span>
            </div>
          </div>

          {/* ── Right: Config ── */}
          <div className="flex flex-col gap-5">

            {/* Quantity card */}
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-100/80 border border-slate-100 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-bold text-slate-800 text-lg">Quantity</h2>
                  <p className="text-slate-400 text-xs mt-0.5">How many NFC cards?</p>
                </div>
                <div className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                  qty === 1
                    ? "bg-indigo-50 text-indigo-600 border border-indigo-100"
                    : "bg-violet-50 text-violet-600 border border-violet-100"
                }`}>
                  {qty === 1 ? "Single Card" : `Bulk — ${qty} Cards`}
                </div>
              </div>

              <QuantitySelector value={qty} onChange={setQty} />

              <div className={`mt-4 rounded-2xl p-4 transition-all ${
                qty === 1
                  ? "bg-indigo-50 border border-indigo-100"
                  : "bg-violet-50 border border-violet-100"
              }`}>
                {qty === 1 ? (
                  <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-indigo-800 font-bold text-sm">Single Card Mode</p>
                      <p className="text-indigo-600 text-xs mt-0.5 leading-relaxed">
                        Enter a custom route and a unique URL will be generated instantly.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3 items-start">
                    <div className="w-8 h-8 rounded-xl bg-violet-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-violet-800 font-bold text-sm">Bulk Mode — {qty} Cards</p>
                      <p className="text-violet-600 text-xs mt-0.5 leading-relaxed">
                        Import any Excel/CSV file. Map columns freely, edit data, then submit.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Checklist */}
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-100/80 border border-slate-100 p-6">
              <h2 className="font-bold text-slate-800 text-lg mb-4">Checklist</h2>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Front card design uploaded", done: !!frontImg },
                  { label: "Back card design uploaded",  done: !!backImg  },
                  { label: "Quantity set",               done: qty >= 1   },
                  {
                    label: qty === 1 ? "Ready to generate route" : "Ready to import spreadsheet data",
                    done: bothUploaded,
                  },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center gap-3 rounded-xl px-4 py-2.5 ${item.done ? "bg-emerald-50" : "bg-slate-50"}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? "bg-emerald-500" : "bg-slate-200"}`}>
                      {item.done && (
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm font-medium ${item.done ? "text-emerald-700" : "text-slate-400"}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={() => bothUploaded && setModal(qty === 1 ? "single" : "bulk")}
              disabled={!bothUploaded}
              className={`w-full py-4 rounded-2xl font-black text-base tracking-wide transition-all duration-300 ${
                bothUploaded
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-2xl shadow-indigo-200 hover:shadow-indigo-300 hover:scale-[1.02] active:scale-[0.98]"
                  : "bg-slate-100 text-slate-300 cursor-not-allowed"
              }`}
            >
              {!bothUploaded
                ? "Upload both sides to continue"
                : qty === 1
                ? "→ Generate Route"
                : `→ Import Data for ${qty} Cards`}
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {modal === "single" && (
        <SingleCardModal
          qty={qty}
          setQty={setQty}
          frontFile={frontFile}
          backFile={backFile}
          setBackFile={setBackFile}
          setFrontFile={setFrontFile}
          setBackImg={setBackImg}
          setFrontImg={setFrontImg}
          onClose={() => setModal(null)}
          onSuccess={() => console.log("Single card submitted")}
        />
      )}
      {modal === "bulk" && (
        <BulkUploadModal
          qty={qty}
          setQty={setQty}
          frontFile={frontFile}
          backFile={backFile}
           setBackFile={setBackFile}
          setFrontFile={setFrontFile}
          setBackImg={setBackImg}
          setFrontImg={setFrontImg}
          onClose={() => setModal(null)}
          onSuccess={() => console.log("Bulk cards submitted")}
        />
      )}
    </div>
  );
}