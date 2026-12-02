// API returns lowercase: "confirmed", "created", "packed", "shipped", "delivered", "cancelled", "returned"
const statusConfig = {
  confirmed: {
    bg: "bg-green-50",
    text: "text-green-600",
    dot: "bg-green-500",
    label: "Confirmed",
  },
  created: {
    bg: "bg-gray-50",
    text: "text-gray-500",
    dot: "bg-gray-400",
    label: "Created",
  },
  packed: {
    bg: "bg-purple-50",
    text: "text-purple-600",
    dot: "bg-purple-400",
    label: "Packed",
  },
  shipped: {
    bg: "bg-blue-50",
    text: "text-blue-600",
    dot: "bg-blue-500",
    label: "Shipped",
  },
  delivered: {
    bg: "bg-green-100",
    text: "text-green-700",
    dot: "bg-green-600",
    label: "Delivered",
  },
  cancelled: {
    bg: "bg-red-50",
    text: "text-red-500",
    dot: "bg-red-400",
    label: "Cancelled",
  },
  returned: {
    bg: "bg-orange-50",
    text: "text-orange-500",
    dot: "bg-orange-400",
    label: "Returned",
  },
  pending: {
    bg: "bg-amber-50",
    text: "text-amber-600",
    dot: "bg-amber-400",
    label: "Pending",
  },
};

export default function StatusBadge({ status }) {
  // Normalize: API may send "confirmed", "Confirmed", etc.
  const key = status?.toLowerCase() ?? "pending";
  const config = statusConfig[key] ?? statusConfig.pending;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase px-3 py-1 rounded-full shadow-sm ${config.bg} ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}