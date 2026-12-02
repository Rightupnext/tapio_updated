import { Tooltip } from "antd";
import { ExternalLink, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default /** Order ID + estimated delivery row */
function OrderMeta({ order }) {
  const navigate = useNavigate();
  return (
    <div className="px-4 pt-4 space-y-3">
      {/* ID + avatar */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
            Order ID
          </p>
          <p className="text-[13px] font-black text-gray-900 mt-0.5 tracking-tight">
            {order.orderNumber}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            {order.estimatedDelivery}
          </p>
        </div>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center shadow-md flex-shrink-0">
          <span className="text-white text-xs font-black">
            {order?.shippingAddress?.fullName?.charAt(0)?.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Carrier chip */}
      <div className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
            <Truck size={15} className="text-blue-600" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide">
              Carrier: {order.carrier || "ShipRocket"}
            </p>
            <p className="text-[12px] font-bold text-gray-800 font-mono tracking-wide">
              {order.trackingNumber || "N/A"}
            </p>
          </div>
        </div>
        <Tooltip title="View Your NFC Card!" placement="top">
          <button
            onClick={() => navigate("/card-designer")}
            className=" cursor-pointer w-7 h-7 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
          >
            <ExternalLink size={11} className="text-gray-500" />
          </button>
        </Tooltip>
      </div>
    </div>
  );
}
