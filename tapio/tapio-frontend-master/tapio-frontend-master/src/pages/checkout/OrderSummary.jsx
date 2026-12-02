import OrderItems from "./OrderItems";
import PriceBreakdown from "./PriceBreakdown";

export default function OrderSummary({
  cartItems,
  subtotal,
  taxes,
  grandTotal,
  onPayment,
}) {
  return (
    <div className="w-full lg:w-80 xl:w-96 shrink-0 flex flex-col gap-4">
      {/* Main Summary Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 sm:px-6 pt-5 pb-4">
          <h2 className="text-base font-bold text-gray-900 mb-4">
            Order Summary
          </h2>

          <OrderItems cartItems={cartItems} />
        </div>

        <div className="h-px bg-gray-100" />

        <div className="px-5 sm:px-6 py-4">
          <PriceBreakdown
            subtotal={subtotal}
            taxes={taxes}
            grandTotal={grandTotal}
          />
        </div>

        <div className="px-5 sm:px-6 pb-5">
          <button
            onClick={onPayment}
            className="w-full bg-[#7424e1] hover:brightness-110 active:scale-95 text-white font-bold text-base py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-200"
          >
            Proceed to Payment <span>→</span>
          </button>

          <p className="text-center text-xs text-gray-400 mt-3 tracking-wide">
            🔒 SECURE CHECKOUT POWERED BY SSL
          </p>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-5 py-4 flex justify-around items-center">
        {[
          { icon: "🛡️", label: "Secured" },
          { icon: "🚚", label: "Fast Delivery" },
          { icon: "↩️", label: "7 Day Return" },
        ].map(({ icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <span className="text-2xl">{icon}</span>
            <span className="text-xs text-gray-500 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}