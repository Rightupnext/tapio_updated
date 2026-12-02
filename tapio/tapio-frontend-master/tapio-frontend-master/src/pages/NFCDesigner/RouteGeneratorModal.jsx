import { useState, useEffect, useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { generateRoutes } from "../../store/slices/GenerateUniqueRoutes.slice";

const BASE_URL = import.meta.env.VITE_NFC_ROUTE_BASE_URL||"https://tapio.cards/";

export default function RouteGeneratorModal({ isOpen, onClose, onConfirm }) {
  const dispatch = useDispatch();
  const { routes, loading } = useSelector(
    (state) => state.generateUniqueRoutes,
  );

  const [tab, setTab] = useState("random");
  const [slug, setSlug] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [customVal, setCustomVal] = useState("");
  const [customAvailable, setCustomAvailable] = useState(null); // null | true | false
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const debounceRef = useRef(null);

  // ── fetch from backend ───────────────────────────────────────────────────
  // ✅ KEY FIX: was `{ data: { name } }` — backend never received `name`
  const fetchRoutes = useCallback(
    (name) => {
      dispatch(generateRoutes({ name }));
    },
    [dispatch],
  );

  // sync redux routes → local state
  useEffect(() => {
    if (routes?.length) {
      setSuggestions(routes);
      if (tab === "random") setSlug((prev) => prev || routes[0]);

      // custom tab: check if exact typed value is in the available list
      if (tab === "custom" && customVal.length >= 3) {
        setCustomAvailable(routes.includes(customVal));
      }
    }
  }, [routes]);

  // seed on modal open
 useEffect(() => {
  if (isOpen) {
    setTab("random");
    setCustomVal("");
    setCustomAvailable(null);
    setError("");
    setCopied(false);
    setSuggestions([]);

    // ✅ ONLY ONE CALL
    if (onConfirm?.preFilledSlug) {
      setSlug(onConfirm.preFilledSlug);
      setTab("custom");
      setCustomVal(onConfirm.preFilledSlug);
    } else {
      setSlug("");
      fetchRoutes("tapio");
    }
  }
}, [isOpen]);

  // ── random: cycle through backend list ──────────────────────────────────
  const regenerate = useCallback(() => {
    if (!suggestions.length) return;
    const others = suggestions.filter((s) => s !== slug);
    const pool = others.length ? others : suggestions;
    setSlug(pool[Math.floor(Math.random() * pool.length)]);
    setError("");
  }, [suggestions, slug]);

  // ── custom: debounce backend check on every keystroke ───────────────────
  const handleCustomChange = (e) => {
    const val = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
    setCustomVal(val);
    setSlug(val || "your-slug");
    setCustomAvailable(null);
    setSuggestions([]);
    setError("");

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (val.length >= 3) {
      // 500 ms debounce — fires after user stops typing
      debounceRef.current = setTimeout(() => {
        fetchRoutes(val);
      }, 500);
    }
  };

  // ── tab switch ───────────────────────────────────────────────────────────
  const handleTabSwitch = (t) => {
    setTab(t);
    setError("");
    setCustomAvailable(null);
    if (t === "random") {
      if (suggestions.length) setSlug(suggestions[0]);
      else fetchRoutes("tapio");
    } else {
      setSlug(customVal || "your-slug");
    }
  };

  // ── validation ───────────────────────────────────────────────────────────
  const validate = () => {
    if (tab === "custom") {
      if (!customVal) return (setError("Please enter a custom slug."), false);
      if (customVal.length < 3)
        return (setError("Slug must be at least 3 characters."), false);
      if (customVal.startsWith("-") || customVal.endsWith("-"))
        return (setError("Slug cannot start or end with a hyphen."), false);
      if (customAvailable === false)
        return (
          setError("This slug is already taken. Pick a suggestion below."),
          false
        );
    }
    return true;
  };

  const handleCopy = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(BASE_URL + slug);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setError("Clipboard access denied.");
    }
  };

  const handleConfirm = () => {
    if (!validate()) return;
    onConfirm?.(slug, BASE_URL + slug);
    onClose?.();
  };

  if (!isOpen) return null;

  // ── style helpers ────────────────────────────────────────────────────────
  const tabCls = (t) =>
    `flex-1 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
      tab === t
        ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-gray-400 dark:border-[#7424e1]"
        : "bg-gray-50 text-gray-500 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
    }`;

  const availabilityUI = () => {
  if (!customVal || customVal.length < 3)
    return (
      <p className="text-xs mt-1.5 text-amber-500 dark:text-amber-400">
        ⚠ Minimum 3 characters required{" "}
        {customVal.length > 0 && (
          <span className="text-gray-400 dark:text-gray-500">
            ({customVal.length}/3)
          </span>
        )}
      </p>
    );
    if (customAvailable === true)
      return (
        <p className="text-xs mt-1.5 text-green-600 dark:text-green-400">
          ✓ Available!
        </p>
      );
    if (customAvailable === false)
      return (
        <p className="text-xs mt-1.5 text-red-500 dark:text-red-400">
          ✗ Already taken — try a suggestion below
        </p>
      );
    return (
      <p className="text-xs mt-1.5 text-gray-400 dark:text-gray-500">
        Lowercase letters, numbers, hyphens only
      </p>
    );
  };

  // ── render ───────────────────────────────────────────────────────────────
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)" }}
    >
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* header */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-gray-100 dark:border-gray-800">
          <div>
            <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">
              Generate route link
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              Create a unique shareable URL for your NFC card
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 mt-0.5 p-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-sm leading-none"
          >
            ✕
          </button>
        </div>

        {/* body */}
        <div className="px-6 py-5 space-y-5">
          {/* tabs */}
          <div className="flex gap-2">
            <button
              className={tabCls("random")}
              onClick={() => handleTabSwitch("random")}
            >
              Random
            </button>
            <button
              className={tabCls("custom")}
              onClick={() => handleTabSwitch("custom")}
            >
              Custom
            </button>
          </div>

          {/* ── RANDOM PANEL ── */}
          {tab === "random" && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Pick a suggestion
                </p>
                <button
                  onClick={() => fetchRoutes("tapio")}
                  disabled={loading}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-50"
                >
                  {loading ? "Loading…" : "↻ Refresh"}
                </button>
              </div>

              {loading && !suggestions.length ? (
                <div className="flex gap-2 flex-wrap">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="h-7 w-24 rounded-lg bg-gray-100 dark:bg-gray-800 animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                <div className="flex gap-2 flex-wrap">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => {
                        setSlug(s);
                        setError("");
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        slug === s
                          ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800"
                          : "bg-gray-50 text-gray-500 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── CUSTOM PANEL ── */}
          {tab === "custom" && (
            <div>
              <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1.5">
                Your custom slug
              </label>
              <input
                type="text"
                value={customVal}
                onChange={handleCustomChange}
                placeholder="e.g. jeeva-tech"
                className="w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />

              {availabilityUI()}

              {/* similar available routes from backend */}
              {customVal.length >= 3 && suggestions.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-1.5">
                    Similar available routes:
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {suggestions
                      .filter((s) => s !== customVal)
                      .slice(0, 6)
                      .map((s) => (
                        <button
                          key={s}
                          onClick={() => {
                            setCustomVal(s);
                            setSlug(s);
                            setCustomAvailable(true);
                            setError("");
                          }}
                          className="px-3 py-1 text-xs rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* preview bar */}
          <div className="flex items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1">
                Your route
              </p>
              <p className="text-sm font-medium font-mono text-gray-900 dark:text-gray-100 truncate">
                <span className="text-gray-400 dark:text-gray-500">
                  {BASE_URL}
                </span>
                <span className="text-blue-600 dark:text-blue-400">{slug}</span>
              </p>
            </div>

            {tab === "random" && (
              <button
                onClick={regenerate}
                title="Pick random"
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300"
              >
                ↻
              </button>
            )}
          </div>

          {/* error */}
          {error && (
            <div className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          {/* copy success */}
          {copied && (
            <div className="text-xs text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg px-3 py-2 flex items-center gap-2">
              <span>✓</span>
              <span>Route copied to clipboard!</span>
            </div>
          )}

          {/* actions */}
          <div className="flex gap-3 pt-1">
            <button
              onClick={handleCopy}
              className="flex-1 py-2.5 hover:cursor-pointer text-sm font-medium rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Copy link
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 py-2.5 text-sm font-medium rounded-xl bg-[#7424e1] hover:bg-[#9758f0] hover:cursor-pointer active:scale-[0.98] text-white transition-all"
            >
              Use this route
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}