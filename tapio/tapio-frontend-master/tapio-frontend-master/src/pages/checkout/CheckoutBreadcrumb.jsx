import { Link } from "react-router-dom";

export default function CheckoutBreadcrumb() {
  return (
    <div className="px-4 sm:px-8 lg:px-12 py-3 text-sm text-gray-400">
      <Link to="/cart" className="text-purple-700 hover:underline font-medium">
        Cart
      </Link>{" "}
      / <span className="text-gray-700 font-semibold">Checkout</span>
    </div>
  );
}