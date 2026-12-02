export default function OrderItems({ cartItems }) {
  return (
    <div className="flex flex-col gap-4">
      {cartItems.map((item) => {
        const product = item.product || {};
        const productId =
          product.product_Code ||
          (typeof item.product === "string" ? item.product : "unknown");

        const qty = item.cartQuantity || 0;
        const price = item.price?.finalPrice || 0;
        const itemTotal = item.subtotal || price * qty;

        const imgUrl = `${import.meta.env.VITE_API_BASE_URL}${
          product.images?.[0]?.url || "/placeholder.png"
        }`;

        if (!product.name && !product.images) return null;

        return (
          <div key={productId} className="flex items-center gap-3">
            {/* Product Image */}
            <div className="w-14 h-14 rounded-xl overflow-hidden bg-purple-50 border border-purple-100 shrink-0">
              <img
                src={imgUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {product.name}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">SKU: {productId}</p>
              <span className="inline-block mt-1 text-xs bg-purple-100 text-purple-700 font-semibold px-2 py-0.5 rounded-full">
                Qty: {qty}
              </span>
            </div>

            {/* Price */}
            <p className="text-sm font-bold text-gray-900 shrink-0">
              ₹{itemTotal.toLocaleString("en-IN")}
            </p>
          </div>
        );
      })}
    </div>
  );
}