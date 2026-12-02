import { useState } from "react";

// ─────────────────────────────────────────────────────────────
// EDITABLE DATA TABLE
// ─────────────────────────────────────────────────────────────
export function EditableDataTable({ rows, columns, onChange }) {
  const [editCell, setEditCell] = useState(null); // { row, col }

  const handleEdit = (ri, col, val) => {
    const updated = rows.map((r, i) => (i === ri ? { ...r, [col]: val } : r));
    onChange(updated);
  };

  const addRow = () => {
    const empty = {};
    columns.forEach((c) => (empty[c] = ""));
    onChange([...rows, empty]);
  };

  const deleteRow = (ri) => onChange(rows.filter((_, i) => i !== ri));

  if (rows.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-bold text-slate-500 tracking-widest uppercase">
          Data Table — {rows.length} record{rows.length !== 1 ? "s" : ""}
        </p>
        <button
          onClick={addRow}
          className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-xl hover:bg-indigo-100 transition-colors"
        >
          + Add Row
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
        <div className="overflow-x-auto max-h-72 overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10">
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-left px-3 py-2.5 text-xs font-bold text-slate-400 w-8">#</th>
                {columns.map((col) => (
                  <th key={col} className="text-left px-3 py-2.5 text-xs font-bold text-slate-500 whitespace-nowrap">
                    {col}
                  </th>
                ))}
                <th className="px-3 py-2.5 text-xs font-bold text-slate-400 w-10">Del</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr
                  key={ri}
                  className={`border-b border-slate-50 ${ri % 2 === 0 ? "bg-white" : "bg-slate-50/50"} hover:bg-indigo-50/30 transition-colors group`}
                >
                  <td className="px-3 py-2 text-xs text-slate-300 font-bold">{ri + 1}</td>
                  {columns.map((col) => (
                    <td key={col} className="px-1 py-1 min-w-[100px]">
                      {editCell?.row === ri && editCell?.col === col ? (
                        <input
                          autoFocus
                          value={row[col] ?? ""}
                          onChange={(e) => handleEdit(ri, col, e.target.value)}
                          onBlur={() => setEditCell(null)}
                          onKeyDown={(e) => e.key === "Enter" && setEditCell(null)}
                          className="w-full px-2 py-1 text-xs bg-white border-2 border-indigo-400 rounded-lg outline-none text-slate-800 font-medium"
                        />
                      ) : (
                        <div
                          onClick={() => setEditCell({ row: ri, col })}
                          className="px-2 py-1 text-xs text-slate-700 font-medium rounded-lg cursor-text hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200 transition-all truncate max-w-[140px]"
                          title={row[col] ?? ""}
                        >
                          {row[col] !== "" && row[col] != null
                            ? String(row[col])
                            : <span className="text-slate-300">—</span>}
                        </div>
                      )}
                    </td>
                  ))}
                  <td className="px-3 py-2 text-center">
                    <button
                      onClick={() => deleteRow(ri)}
                      className="w-6 h-6 rounded-lg bg-red-50 text-red-400 hover:bg-red-100 hover:text-red-600 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}