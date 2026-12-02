import { useState } from "react";
import { ChevronUp } from "lucide-react";
import StatusBadge from "./StatusBadge";
import OrderDetail from "./OrderDetail";

export default function OrderCard({ order, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  // Real API fields
  const productName = order.items?.[0]?.name ?? "—";
  const itemCount = order.items?.length ?? 0;
  const grandTotal = order.pricing?.grandTotal ?? 0;
  const date = new Date(order.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div
      className={`bg-white rounded-2xl shadow-sm border transition-all duration-200
        ${expanded ? "border-blue-100 shadow-blue-50/50 shadow-md" : "border-gray-100"}`}
    >
      <div
        className="p-4 cursor-pointer"
        onClick={() => setExpanded((v) => !v)}
      >
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] text-gray-400 font-mono tracking-wide">
              {order.orderNumber}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{date}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <StatusBadge status={order.orderStatus} />
            <span className="text-sm font-bold text-gray-800">
              ₹{grandTotal.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Collapsed summary */}
        {!expanded && (
          <div className="mt-2 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-800">{productName}</p>
              <p className="text-xs text-gray-400 mt-0.5">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </p>
            </div>
            <button className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
              View Details
            </button>
          </div>
        )}

        {/* Expanded header extra */}
        {expanded && (
          <div className="flex justify-end mt-1">
            <ChevronUp size={16} className="text-gray-400" />
          </div>
        )}
      </div>

      {/* Expanded Detail */}
      {expanded && (
        <div className="px-4 pb-4">
          <OrderDetail order={order} defaultExpanded={defaultExpanded}/>
        </div>
      )}
    </div>
  );
}