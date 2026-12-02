import { useState, useRef, useCallback } from "react";
import * as XLSX from "xlsx";
import { ColumnMapper } from "./Columnmapper";
import { EditableDataTable } from "./Editabledatatable";
import { useDispatch } from "react-redux";
import { bulkUploadOrder } from "../../../store/slices/bulkOrderSlice";
// ─────────────────────────────────────────────────────────────
// BULK UPLOAD MODAL
// ─────────────────────────────────────────────────────────────
const NFC_FIELDS = [
  "name",
  "job",
  "route",
  "phone",
  "email",
  "company",
  "address",
  "website",
];

const TABS = [
  { id: "upload", label: "1. Upload" },
  { id: "map", label: "2. Map Columns" },
  { id: "table", label: "3. Review & Edit" },
];

function BulkUploadModal({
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
  const [rawRows, setRawRows] = useState([]);
  const [rows, setRows] = useState([]); // editable copy
  const [columns, setColumns] = useState([]); // extracted from file
  const [mapping, setMapping] = useState({}); // col → nfc field
  const [fileName, setFileName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [tab, setTab] = useState("upload"); // upload | map | table
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const fileRef = useRef();

  // ── File parsing ───────────────────────────────────────────
  const parseFile = (file) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const wb = XLSX.read(e.target.result, { type: "binary" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(ws, { defval: "" });
      const limited = data.slice(0, qty);
      const cols = limited.length > 0 ? Object.keys(limited[0]) : [];

      // Auto-detect mapping by lowercase match
      const autoMap = {};
      cols.forEach((c) => {
        const lc = c.toLowerCase();
        if (NFC_FIELDS.includes(lc)) autoMap[c] = lc;
      });

      setRawRows(limited);
      setRows(limited.map((r) => ({ ...r })));
      setColumns(cols);
      setMapping(autoMap);
      setTab("map");
    };
    reader.readAsBinaryString(file);
  };

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) parseFile(file);
    },
    [qty], // eslint-disable-line react-hooks/exhaustive-deps
  );

  // ── Template download ──────────────────────────────────────
  const downloadTemplate = () => {
    const ws = XLSX.utils.json_to_sheet([
      {
        name: "John Doe",
        job: "Engineer",
        route: "john-doe",
        phone: "+91 9876543210",
        email: "john@example.com",
        company: "Acme Corp",
        address: "Chennai, India",
        website: "https://johndoe.com",
      },
      {
        name: "Jane Smith",
        job: "Designer",
        route: "jane-smith",
        phone: "+91 9876543211",
        email: "jane@example.com",
        company: "Acme Corp",
        address: "Bangalore, India",
        website: "https://janesmith.com",
      },
    ]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "NFC Cards");
    XLSX.writeFile(wb, "nfc_cards_template.xlsx");
  };

  // ── Apply column mapping before submit ─────────────────────
  const applyMapping = (rawRow) => {
    const out = {};
    Object.entries(rawRow).forEach(([col, val]) => {
      const mapped = mapping[col];
      out[mapped || col] = val;
    });
    return out;
  };

  // ── Data payload ───────────────────────────────────────────
  const buildPayload = () => ({
    type: "bulk",
    qty,
    front: frontFile?.name,
    back: backFile?.name,
    columnMapping: mapping,
    cards: rows.map(applyMapping),
  });

  // ── Submit handler ─────────────────────────────────────────
  const handleSubmit = async () => {
    if (rows.length === 0 || status === "loading") return;

    setStatus("loading");
    setError("");

    try {
      const formData = new FormData();

      // 🔥 Required fields
      formData.append("type", "bulk");
      formData.append("qty", qty);

      // 🔥 FILES (IMPORTANT)

      formData.append("front", frontFile);
      formData.append("back", backFile);

      // 🔥 JSON डेटा
      formData.append("cards", JSON.stringify(rows.map(applyMapping)));
      formData.append("columnMapping", JSON.stringify(mapping));

      // 🚀 DISPATCH
      const res = await dispatch(bulkUploadOrder({ data: formData }));

      if (res.meta.requestStatus === "fulfilled") {
        setStatus("success");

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
        }
      } else {
        throw new Error(res.payload || "Upload failed");
      }
    } catch (e) {
      setStatus("error");
      setError(e.message);
    }
  };

  const isTabDisabled = (id) => {
    if (id === "map") return columns.length === 0;
    if (id === "table") return rows.length === 0;
    return false;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-5 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-violet-200 text-xs font-semibold tracking-widest uppercase mb-0.5">
                Bulk Upload
              </p>
              <h2 className="text-white font-bold text-xl">
                Import & Configure Cards
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-2xl px-3 py-1.5 text-white text-sm font-bold">
                {qty} cards
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
              >
                ×
              </button>
            </div>
          </div>

          {/* Tab bar */}
          <div className="flex gap-1 mt-4">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => !isTabDisabled(t.id) && setTab(t.id)}
                disabled={isTabDisabled(t.id)}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  tab === t.id
                    ? "bg-white text-violet-700"
                    : isTabDisabled(t.id)
                      ? "text-white/30 cursor-not-allowed"
                      : "text-white/70 hover:text-white hover:bg-white/20"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5">
          {/* ── TAB 1: Upload ── */}
          {tab === "upload" && (
            <>
              <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3">
                <div>
                  <p className="text-amber-800 font-semibold text-sm">
                    Need a template?
                  </p>
                  <p className="text-amber-600 text-xs mt-0.5">
                    Any columns work — no required fields
                  </p>
                </div>
                <button
                  onClick={downloadTemplate}
                  className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors"
                >
                  ↓ Template
                </button>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current.click()}
                className={`relative flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed cursor-pointer transition-all py-14 ${
                  dragOver
                    ? "border-violet-400 bg-violet-50"
                    : "border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300"
                }`}
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  onChange={(e) =>
                    e.target.files[0] && parseFile(e.target.files[0])
                  }
                />
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center ${dragOver ? "bg-violet-100" : "bg-white shadow-sm"}`}
                >
                  <svg
                    className={`w-7 h-7 ${dragOver ? "text-violet-500" : "text-slate-400"}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                {fileName ? (
                  <div className="text-center">
                    <p className="font-bold text-slate-700 text-sm">
                      {fileName}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {rawRows.length} row{rawRows.length !== 1 ? "s" : ""} —
                      click to replace
                    </p>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="font-semibold text-slate-600 text-sm">
                      Drop your Excel / CSV file here
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      .xlsx · .xls · .csv — any columns accepted
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3 text-indigo-700 text-xs font-medium leading-relaxed">
                <strong>No required fields.</strong> Upload any spreadsheet —
                you'll map your columns to NFC card fields in the next step. All
                your original data is preserved.
              </div>
            </>
          )}

          {/* ── TAB 2: Column Mapping ── */}
          {tab === "map" && (
            <>
              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3 text-indigo-700 text-xs font-medium">
                <strong>{columns.length} columns detected</strong> from{" "}
                <em>{fileName}</em>. Fields auto-matched where possible. Adjust
                mappings below — leave as "as-is" to keep original column names.
              </div>
              <ColumnMapper
                extractedCols={columns}
                mapping={mapping}
                onChange={setMapping}
              />
              <div className="flex justify-end">
                <button
                  onClick={() => setTab("table")}
                  className="px-6 py-2.5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
                >
                  Review Data →
                </button>
              </div>
            </>
          )}

          {/* ── TAB 3: Editable Table ── */}
          {tab === "table" && (
            <>
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl px-4 py-3 text-emerald-700 text-xs font-medium">
                Click any cell to edit. Use <strong>+ Add Row</strong> to insert
                extra rows. Hover a row to reveal the delete button.
              </div>

              {rows.length > 0 && (
                <>
                  {/* Column mapping badges */}
                  <div className="flex flex-wrap gap-2">
                    {columns.map((col) => (
                      <span
                        key={col}
                        className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 font-medium"
                      >
                        {col}
                        {mapping[col] && (
                          <span className="ml-1 text-violet-500 font-bold">
                            → {mapping[col]}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <EditableDataTable
                    rows={rows}
                    columns={columns}
                    onChange={setRows}
                  />

                  {rows.length < qty && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 text-amber-700 text-xs font-semibold">
                      ⚠ {qty - rows.length} row
                      {qty - rows.length !== 1 ? "s" : ""} missing for {qty}{" "}
                      card{qty !== 1 ? "s" : ""}
                    </div>
                  )}
                </>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3 text-red-700 text-sm font-semibold">
                  {error}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 flex gap-3 items-center">
          <div className="flex-1 text-xs text-slate-400 font-medium hidden md:block">
            {rows.length > 0
              ? `${rows.length} record${rows.length !== 1 ? "s" : ""} ready to submit`
              : "Upload a file to continue"}
          </div>
          <button
            onClick={onClose}
            className="px-5 py-3 rounded-2xl border-2 border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          {tab !== "table" && rows.length > 0 && (
            <button
              onClick={() => setTab("table")}
              className="px-5 py-3 hidden md:block rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 transition-colors"
            >
              Skip to Review
            </button>
          )}
          <button
            disabled={
              rows.length === 0 || status === "loading" || status === "success"
            }
            onClick={handleSubmit}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold text-sm shadow-lg shadow-violet-200 hover:shadow-violet-300 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {status === "loading"
              ? "Submitting…"
              : status === "success"
                ? `✓ Uploaded ${rows.length} cards!`
                : `Submit ${rows.length > 0 ? rows.length : qty} Cards`}
          </button>
        </div>
      </div>
    </div>
  );
}
export default BulkUploadModal;
