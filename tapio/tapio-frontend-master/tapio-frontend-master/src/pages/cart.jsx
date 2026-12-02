import {
  MinusOutlined,
  PlusOutlined,
  DeleteOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { useCart } from "../context/CartContext";
import { data, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateCartItem, removeCartItem } from "../store/slices/cart.slice";

export default function CartSidebar() {
  // UI state from context
  const { isCartOpen, setIsCartOpen } = useCart();

  // Data state from Redux
  const dispatch = useDispatch();
  const { items: cartItems, totalAmount: subtotal } = useSelector(
    (state) => state.cart,
  );

  const handleUpdateQuantity = (item, change) => {
    const currentQty = item.cartQuantity || item.quantity || 0;
    const newQty = currentQty + change;
    if (newQty < 1) return;

    const pid = item.product._id;
    console.log("Updating cart item", { productId: pid, newQty });
    const formdata = {
      productId: pid,
      quantity: newQty,
    }
    dispatch(
      updateCartItem({
       data: formdata,
      }),
    );
  };

  const handleRemoveItem = (productId) => {
    // genericThunk now supports :productId -> payload.productId
    dispatch(removeCartItem({ productId }));
  };

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[320px] sm:w-[400px] bg-white z-50 shadow-xl transform transition-transform duration-300
        ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">My Cart</h2>
          <button onClick={() => setIsCartOpen(false)}>
            <CloseOutlined className="cursor-pointer" />
          </button>
        </div>

        {/* Items */}
        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-180px)]">
          {cartItems.length === 0 && (
            <p className="text-center text-gray-500">Your cart is empty</p>
          )}

          {cartItems.map((item) => {
            // Structure based on GET /my-cart API
            const product = item.product || {};
            // Fallback for product ID if product is populated or just an ID string (edge case)
            const productId =
              product._id ||
              (typeof item.product === "string" ? item.product : null);

            // API returns "cartQuantity"
            const qty = item.cartQuantity || 0;

            // API returns price object with finalPrice
            const priceObj = item.price || {};
            const displayPrice = priceObj.finalPrice || 0;

            if (!productId) return null; // Skip invalid items

            return (
              <div
                key={productId}
                className="flex gap-3 bg-purple-50 p-3 rounded-xl"
              >
                <img
                  src={`${import.meta.env.VITE_API_BASE_URL}${product.images?.find((img) => img.url)?.url || "/placeholder.png"}`}
                  alt={product.name || "Product"}
                  className="w-16 h-16 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h3 className="font-semibold text-sm">
                    {product.name || "Unknown Product"}
                  </h3>
                  <p className="font-bold">₹{displayPrice}</p>

                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleUpdateQuantity(
                            { product: { _id: productId }, quantity: qty },
                            -1,
                          )
                        }
                      >
                        <MinusOutlined />
                      </button>

                      <span>{qty}</span>

                      <button
                        onClick={() =>
                          handleUpdateQuantity(
                            { product: { _id: productId }, quantity: qty },
                            1,
                          )
                        }
                      >
                        <PlusOutlined />
                      </button>
                    </div>

                    <button onClick={() => handleRemoveItem(productId)}>
                      <DeleteOutlined />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t">
          <div className="flex justify-between font-bold mb-3">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
            <button className="w-full bg-[#7424e1] hover:bg-[#5a189a] mb-2 text-white cursor-pointer py-3 rounded-lg">
              Checkout
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
