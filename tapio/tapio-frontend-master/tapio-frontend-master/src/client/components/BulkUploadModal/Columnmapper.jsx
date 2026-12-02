// ─────────────────────────────────────────────────────────────
// COLUMN MAPPER — maps extracted columns to NFC fields (optional)
// ─────────────────────────────────────────────────────────────
const NFC_FIELDS = ["name", "job", "route", "phone", "email", "company", "address", "website", "custom"];

export function ColumnMapper({ extractedCols, mapping, onChange }) {
  return (
    <div>
      <p className="text-xs font-bold text-slate-500 tracking-widest uppercase mb-3">
        Column Mapping (optional)
      </p>
      <div className="grid grid-cols-2 gap-2">
        {extractedCols.map((col) => (
          <div key={col} className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2">
            <span className="text-xs font-semibold text-slate-600 flex-1 truncate" title={col}>
              {col}
            </span>
            <svg className="w-3 h-3 text-slate-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <select
              value={mapping[col] || ""}
              onChange={(e) => onChange({ ...mapping, [col]: e.target.value })}
              className="text-xs bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-700 font-medium outline-none focus:border-indigo-400 flex-shrink-0"
            >
              <option value="">as-is</option>
              {NFC_FIELDS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}