import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import api from "../store/api";

import CheckoutBreadcrumb from "./checkout/CheckoutBreadcrumb";
import ShippingAddressForm from "./checkout/ShippingAddressForm";
import PaymentMethod from "./checkout/PaymentMethod";
import OrderSummary from "./checkout/OrderSummary";
import CheckoutFooter from "./checkout/CheckoutFooter";
import { getCart } from "../store/slices/cart.slice";
import { useNavigate } from "react-router-dom";

// ✅ Success Modal Component
function SuccessModal({ type, onDone }) {
  const isPayment = type === "payment";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 flex flex-col items-center text-center animate-fade-in">
        {/* Animated checkmark circle */}
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5">
          <svg
            className="w-10 h-10 text-green-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {isPayment ? "Payment Successful!" : "Order Placed!"}
        </h2>

        <p className="text-gray-500 text-sm mb-1">
          {isPayment
            ? "Your payment has been processed and your order is confirmed."
            : "Your Cash on Delivery order has been placed successfully."}
        </p>

        <p className="text-gray-400 text-xs mb-7">
          You will receive a confirmation email shortly.
        </p>

        <div className="w-full border-t border-gray-100 pt-5">
          <button
            onClick={onDone}
            className="w-full bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
};

export default function CheckoutPage() {
  const navigate=useNavigate()
  const { items: cartItems, totalAmount } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [paymentMethod, setPaymentMethod] = useState("RAZORPAY");
  const [form, setForm] = useState(INITIAL_FORM);

  // Modal state: null | "payment" | "cod"
  const [successType, setSuccessType] = useState(null);

  const subtotal = totalAmount;
  const taxes = Math.round(subtotal * 0.06 * 100) / 100;
  const grandTotal = subtotal + taxes;

  const loadRazorpay = () =>
    new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  // Called when user clicks "Done" in the modal
  const handleDone = () => {
    setSuccessType(null);
    setForm(INITIAL_FORM);
    setPaymentMethod("RAZORPAY");
    dispatch(getCart()); // Refresh cart to show it's empty
    navigate('/orders')
  };

  const handlePayment = async () => {
    try {
      if (paymentMethod === "COD") {
        await api.post("/razorpay/save-order", {
          paymentMethod: "COD",
          shippingAddress: form,
        });

        setSuccessType("cod");
        return;
      }

      const res = await loadRazorpay();
      if (!res) {
        alert("Razorpay SDK failed to load");
        return;
      }

      // 1️⃣ Create App Order
      const orderRes = await api.post("/razorpay/save-order", {
        paymentMethod: "RAZORPAY",
        shippingAddress: form,
      });

      const { orderId } = orderRes.data;

      // 2️⃣ Create Razorpay Order
      const razorpayRes = await api.post("/razorpay/create-razorpay-payment", {
        orderId,
      });

      const data = razorpayRes.data;
      if (!data.key) {
        throw new Error("Razorpay key is not configured on the server");
      }

      // 3️⃣ Open Razorpay
      const options = {
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: "Tapio NFC Cards",
        description: "Purchase",

        order_id: data.razorpayOrderId,

        handler: async function (response) {
          try {
            await api.post("/razorpay/verify", {
              orderId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            // ✅ Show success modal instead of alert
            setSuccessType("payment");
          } catch (verifyErr) {
            console.error(verifyErr);
            alert(
              verifyErr.response?.data?.message || "Payment verification failed",
            );
          }
        },

        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },

        theme: {
          color: "#7424e1",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Payment failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      {/* Success Modal */}
      {successType && <SuccessModal type={successType} onDone={handleDone} />}

      {/* <CheckoutBreadcrumb /> */}

      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Checkout
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <p className="text-lg text-gray-500 mb-4">Your cart is empty.</p>
            <a href="/" className="text-purple-700 font-bold hover:underline">
              Continue Shopping
            </a>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* LEFT */}
            <div className="flex-1 w-full flex flex-col gap-5">
              <ShippingAddressForm form={form} setForm={setForm} />
              <PaymentMethod
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
              />
            </div>

            {/* RIGHT */}
            <OrderSummary
              cartItems={cartItems}
              subtotal={subtotal}
              taxes={taxes}
              grandTotal={grandTotal}
              paymentMethod={paymentMethod}
              form={form}
              onPayment={handlePayment}
            />
          </div>
        )}
      </div>

      <CheckoutFooter />
    </div>
  );
}
