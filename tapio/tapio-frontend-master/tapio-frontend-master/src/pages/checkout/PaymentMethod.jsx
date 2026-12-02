export default function PaymentMethod({ paymentMethod, setPaymentMethod }) {
  const options = [
    {
      id: "RAZORPAY",
      label: "Razorpay (Online)",
      sub: "Cards, UPI, Netbanking",
      icon: "💳",
    },
    {
      id: "COD",
      label: "Cash on Delivery",
      sub: "Pay when you receive",
      icon: "💵",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-5">
        <span className="text-xl">💳</span>
        <h2 className="text-lg font-bold text-gray-900">Payment Method</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map(({ id, label, sub, icon }) => (
          <button
            key={id}
            onClick={() => setPaymentMethod(id)}
            className={`flex items-center gap-3 border-2 rounded-xl px-4 py-4 text-left transition-all cursor-pointer w-full ${
              paymentMethod === id
                ? "border-purple-600 bg-purple-50"
                : "border-gray-200 bg-white hover:border-purple-300"
            }`}
          >
            {/* Radio dot */}
            <div
              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                paymentMethod === id ? "border-purple-600" : "border-gray-300"
              }`}
            >
              {paymentMethod === id && (
                <div className="w-2 h-2 rounded-full bg-purple-600" />
              )}
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
            </div>

            {/* Icon */}
            <span className="text-2xl shrink-0">{icon}</span>
          </button>
        ))}
      </div>
    </div>
  );
}