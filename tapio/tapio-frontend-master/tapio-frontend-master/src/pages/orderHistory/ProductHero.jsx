import StatusBadge from "./StatusBadge";



export default function ProductHero({ order }) {
  return (
    <div className="relative mx-4 mt-4 rounded-2xl bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 overflow-hidden">
      {/* Card mockup */}
      <div className="flex items-center justify-center py-8">
        <div
          className="relative w-44 h-28 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 flex flex-col justify-between"
          style={{ transform: "rotate(-4deg)" }}
        >
          {/* Top row */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="white"
                  strokeWidth="2"
                  opacity="0.5"
                />
                <circle cx="12" cy="12" r="4" fill="white" />
              </svg>
            </div>
            <span className="text-[9px] font-black tracking-widest text-slate-500 uppercase">
              NFC
            </span>
          </div>
          {/* Text lines */}
          <div className="space-y-1.5">
            <div className="h-1.5 w-4/5 bg-slate-200 rounded-full" />
            <div className="h-1.5 w-3/5 bg-slate-200 rounded-full" />
            <div className="h-1.5 w-2/3 bg-slate-200 rounded-full" />
          </div>
          {/* Shine */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/60 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
      {/* Status badge absolute top-right */}
      <div className="absolute top-3 right-3">
        <StatusBadge status={order?.orderStatus} />
      </div>
    </div>
  );
}
