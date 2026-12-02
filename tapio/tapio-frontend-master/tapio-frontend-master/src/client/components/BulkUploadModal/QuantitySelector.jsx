// ─────────────────────────────────────────────────────────────
// QUANTITY SELECTOR
// ─────────────────────────────────────────────────────────────
function QuantitySelector({ value, onChange }) {
  return (
    <div className="flex items-center gap-0 rounded-2xl overflow-hidden border border-slate-200 w-fit shadow-sm">
      <button
        onClick={() => onChange(Math.max(1, value - 1))}
        className="w-11 h-11 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors text-lg font-light"
      >
        −
      </button>
      <span className="w-14 h-11 flex items-center justify-center font-bold text-slate-800 text-sm border-x border-slate-200 bg-white">
        {value}
      </span>
      <button
        onClick={() => onChange(value + 1)}
        className="w-11 h-11 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-colors text-lg font-light"
      >
        +
      </button>
    </div>
  );
}
export default QuantitySelector;