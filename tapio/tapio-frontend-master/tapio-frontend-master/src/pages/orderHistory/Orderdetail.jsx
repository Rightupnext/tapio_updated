import { Download, MapPin, CreditCard, SmartphoneNfc } from "lucide-react";
import OrderStepper from "./OrderStepper";
import { Link, useNavigate } from "react-router-dom";
import { Image } from "antd";

// Maps orderStatus to stepper steps
const STATUS_STEPS = ["created", "confirmed", "packed", "shipped", "delivered"];

function buildSteps(orderStatus, shipmentTracking = []) {
  const currentIndex = STATUS_STEPS.indexOf(orderStatus);

  return STATUS_STEPS.map((s, i) => {
    // Try to pull a date from shipment tracking if available
    const trackEntry = shipmentTracking[i];
    return {
      label: s.charAt(0).toUpperCase() + s.slice(1),
      date: trackEntry?.time
        ? new Date(trackEntry.time).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          })
        : "",
    };
  });
}

export default function OrderDetail({ order, defaultExpanded }) {
  const navigate = useNavigate();

  const item = order.items?.[0];
  const addr = order.shippingAddress ?? {};
  const payment = order.payment ?? {};
  const pricing = order.pricing ?? {};
  const tracking = order.shipment?.tracking ?? [];

  const steps = buildSteps(order.orderStatus, tracking);
  const currentStep = STATUS_STEPS.indexOf(order.orderStatus);

  return (
    <div className="mt-3 space-y-4">
      {/* Stepper */}
      <OrderStepper steps={steps} currentStep={currentStep} />

      {/* Product */}
      {item && (
        <>
          <div className="flex items-center gap-3 py-3 border-t border-gray-100">
            {item.product?.images?.[0]?.url ? (
              <>
                <Image
                  src={
                    item.product?.images?.[0]?.url
                      ? `${import.meta.env.VITE_API_BASE_URL}${item.product.images[0].url}`
                      : "https://via.placeholder.com/150"
                  }
                  alt={item.name}
                  className="!w-14 !h-14  object-cover shadow-md"
                />
              </>
            ) : (
              <div className="w-14 h-14 rounded-xl bg-gray-900 flex items-center justify-center flex-shrink-0 shadow-md">
                <div className="w-8 h-5 rounded bg-gray-700 border border-gray-600" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">
                {item.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Qty: {item.quantity} {item.unit} × ₹
                {item.price?.basePrice?.toFixed(2)}/unit
              </p>
              {item.price?.discount > 0 && (
                <p className="text-xs text-green-500 mt-0.5">
                  {item.price.discount}% discount applied
                </p>
              )}
            </div>
            <span className="text-sm font-bold text-gray-800">
              ₹{item.subtotal?.toFixed(2)}
            </span>
          </div>
          <Link to={`/nfc-card-form-editor/${item.route}`}>
            <button
              className="flex-1 flex w-full items-center justify-center gap-2 py-2.5 rounded-xl cursor-pointer 
    bg-gradient-to-r from-[#7325e0] to-purple-500 
    text-white text-sm font-semibold 
    shadow-md hover:shadow-lg 
    hover:scale-[1.02] 
    transition-all duration-200"
            >
              <SmartphoneNfc size={16} />
              Edit your Profile Card
            </button>
          </Link>
        </>
      )}

      {/* Shipping & Payment */}
      <div className="grid grid-cols-2 gap-3 py-3 border-t border-gray-100">
        <div>
          <div className="flex items-center gap-1.5 mb-1.5">
            <MapPin size={12} className="text-gray-400" />
            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
              Shipping Address
            </p>
          </div>
          <p className="text-xs text-gray-700 leading-relaxed">
            {addr.fullName && (
              <>
                <span className="font-medium">{addr.fullName}</span>
                <br />
              </>
            )}
            {addr.addressLine1 && (
              <>
                {addr.addressLine1}
                <br />
              </>
            )}
            {addr.addressLine2 && (
              <>
                {addr.addressLine2}
                <br />
              </>
            )}
            {addr.city && <>{addr.city}, </>}
            {addr.state && (
              <>
                {addr.state}
                <br />
              </>
            )}
            {addr.pincode && <>{addr.pincode}, </>}
            {addr.country}
          </p>
        </div>
        <div>
          <div className="flex items-center gap-1.5 mb-1.5">
            <CreditCard size={12} className="text-gray-400" />
            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
              Payment Info
            </p>
          </div>
          <div className="flex items-center gap-1 mb-0.5">
            <span
              className={
                payment.status === "paid"
                  ? "text-green-500 text-md font-bold"
                  : "text-amber-500 text-xs"
              }
            >
              {payment.status === "paid" ? "✓" : "○"}
            </span>
            <p className="text-xs text-gray-700 capitalize">{payment.method}</p>
          </div>
          <p className="text-xs text-gray-400 capitalize">{payment.status}</p>
          {payment.razorpay?.paymentId && (
            <p className="text-[10px] text-gray-300 font-mono mt-0.5 truncate">
              {payment.razorpay.paymentId}
            </p>
          )}
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="py-3 border-t border-gray-100 space-y-2">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Subtotal</span>
          <span>₹{pricing.subTotal?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Shipping</span>
          <span>₹{pricing.shippingCharge?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>Tax</span>
          <span>₹{pricing.tax?.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm font-bold text-gray-800 pt-1 border-t border-gray-100">
          <span>Grand Total</span>
          <span className="text-blue-600">
            ₹{pricing.grandTotal?.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-1">
        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
          <Download size={14} />
          Invoice
        </button>
        <button
          onClick={() => navigate(`/track-order`, { state: { order } })}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
        >
          <span className="text-base">◎</span>
          Track Order
        </button>
      </div>

      <button className="w-full text-center text-xs text-blue-500 font-medium hover:text-blue-600 transition-colors pb-1">
        {defaultExpanded ? "View Less Details" : "View Full Details"}
      </button>
    </div>
  );
}
