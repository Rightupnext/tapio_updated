export default function PriceBreakdown({ subtotal, taxes, grandTotal }) {
  return (
    <div className="space-y-2.5">
      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Subtotal</span>
        <span className="font-semibold text-gray-900">
          ₹{subtotal.toLocaleString("en-IN")}.00
        </span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Shipping</span>
        <span className="font-semibold text-green-600">Free</span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-gray-500">Taxes</span>
        <span className="font-semibold text-gray-900">₹{taxes.toFixed(2)}</span>
      </div>

      <div className="h-px bg-gray-100 !my-3" />

      <div className="flex justify-between items-center">
        <span className="text-base font-bold text-gray-900">Total</span>
        <span className="text-xl font-extrabold text-purple-700">
          ₹{grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
}