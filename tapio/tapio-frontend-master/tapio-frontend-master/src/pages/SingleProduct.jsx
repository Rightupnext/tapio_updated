import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../store/slices/product.slice";
import { addToCart, updateCartItem } from "../store/slices/cart.slice";
import Magnifier from "react-magnifier";
import ReactMarkdown from "react-markdown";
import Icon1 from "../../src/assets/single-product/icon1.png";
import Icon2 from "../../src/assets/single-product/icon2.png";
import Icon3 from "../../src/assets/single-product/icon3.png";
import Icon4 from "../../src/assets/single-product/icon4.png";
import RouteGeneratorModal from "../pages/NFCDesigner/RouteGeneratorModal";
import { message } from "antd";
const SingleProduct = () => {
  const location = useLocation();
  const productId = location.state?.productId;
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selected: product, loading } = useSelector((state) => state.products);
  // const {cartItems} = useSelector((state) => state.cart.items);
  const { items: cartItems, userDetails } = useSelector((state) => state.cart);
  const cartItem = cartItems.find(
    (item) => (item.product?._id || item.product) === product?._id,
  );
  //*Route modal state*/
  const [isOpen, setisOpen] = useState(false);
  const quantity = cartItem?.cartQuantity || cartItem?.quantity || 1;
  const [isModified, setIsModified] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    designation: "",
    company: "",
    email: "",
    logo: null,
    logoPreview: null,
  });
  useEffect(() => {
    if (userDetails) {
      setForm((prev) => ({
        ...prev,
        name: userDetails.name || "",
        phone: userDetails.phone || "",
        designation: userDetails.designation || "",
        company: userDetails.company || "",
        email: userDetails.email || "",
        logoPreview: userDetails.logo
          ? `${import.meta.env.VITE_API_BASE_URL}${userDetails.logo}`
          : null,
      }));
    }
  }, [userDetails]);
  useEffect(() => {
    if (!userDetails) return;

    const modified =
      form.name !== (userDetails.name || "") ||
      form.phone !== (userDetails.phone || "") ||
      form.designation !== (userDetails.designation || "") ||
      form.company !== (userDetails.company || "") ||
      form.email !== (userDetails.email || "") ||
      form.logo !== null;

    setIsModified(modified);
  }, [form, userDetails]);
  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm((prev) => ({
      ...prev,
      logo: file,
      logoPreview: URL.createObjectURL(file),
    }));
  };
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const user = useSelector((state) => state.auth?.user);
  const role = user?.role || "customer";

  const isUpdateMode = Boolean(userDetails?.name);
  const [activeImage, setActiveImage] = useState(null);
  const handleOpenModal = () => {
    setisOpen(true);
  };
  // ✅ QUANTITY HANDLER
  const handleQuantityChange = (newQty) => {
    const validQty = Math.max(1, newQty);

    if (!cartItems) {
      // Add to cart if not exists
      dispatch(
        addToCart({
          productId: product._id,
          quantity: validQty,
        }),
      );
    } else {
      // Update existing
      dispatch(
        updateCartItem({
          productId: product._id,
          quantity: validQty,
        }),
      );
    }
  };

  // ✅ INLINE IMAGE RESOLVER (NO UTILS)
  const resolveImage = (url) => {
    if (!url) return "/placeholder.png";
    if (url.startsWith("http")) return url;
    return `${import.meta.env.VITE_API_BASE_URL}${url}`;
  };

  // ✅ FETCH PRODUCT
  useEffect(() => {
    if (productId) {
      dispatch(fetchProductById({ id: productId }));
    }
  }, [productId, dispatch]);

  // ✅ SET DEFAULT IMAGE
  useEffect(() => {
    if (product?.images?.length) {
      setActiveImage(product.images[0].url);
    }
  }, [product]);

  if (loading) {
    return <p className="text-center py-20">Loading product...</p>;
  }

  if (!product) {
    return <p className="text-center py-20">Product not found</p>;
  }

  const images = product.images || [];

  const getPriceData = () => {
    const p = product?.price || {};

    const calcFinal = (price, discount) =>
      discount ? Math.round(price - (price * discount) / 100) : price;

    switch (role) {
      case "wholesale":
        return {
          price:
            p.finalPrice ?? calcFinal(p.wholesale_price, p.wholesale_discount),
          mrp: p.wholesale_price,
          discount: p.wholesale_discount || 0,
          label: "Wholesale price applied",
          color: "text-orange-600",
        };

      case "customer":
        return {
          price:
            p.finalPrice ?? calcFinal(p.customer_price, p.customer_discount),
          mrp: p.customer_price,
          discount: p.customer_discount || 0,
          label: "",
          color: "text-[#7424e1]",
        };

      case "admin":
      default:
        return {
          price: calcFinal(p.customer_price, p.customer_discount),
          mrp: p.customer_price,
          discount: p.customer_discount || 0,
          label: "Admin pricing view",
          color: "text-blue-600",
        };
    }
  };

  const pricing = getPriceData();
  const isOutOfStock = product.currentStock <= 0;
  const onClose = () => {
    setisOpen(false);
  };
  const handleRouteConfirm = (slug) => {
    if (isOutOfStock) return;
    const formData = new FormData();

    formData.append("productId", product._id);
    formData.append("quantity", quantity);
    formData.append("qrUrl", slug);
    formData.append("route", slug);

    formData.append("userDetails[name]", form.name);
    formData.append("userDetails[phone]", form.phone);
    formData.append("userDetails[designation]", form.designation);
    formData.append("userDetails[company]", form.company);
    formData.append("userDetails[email]", form.email);

    if (form.logo) {
      formData.append("logo", form.logo); // file
    }
    const action = cartItem
      ? updateCartItem({ data: formData })
      : addToCart({ data: formData });

    dispatch(action)
      .unwrap()
      .then(() => {
        setisOpen(false); // ✅ CLOSE MODAL HERE
      })
      .catch((err) => {
        message.error(err?.message || "Something went wrong");
      });

    // console.log("slug",slug)
  };
  return (
    <>
      <div className="min-h-screen bg-[#FAF8F2] py-6 px-3">
        <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-xl p-6 grid md:grid-cols-2 gap-8">
          {/* LEFT */}
          <div>
            <div className="border-2 border-[#7424e1] rounded-xl p-4 rounded-xl">
              <Magnifier
                src={resolveImage(activeImage)}
                zoomFactor={1.8}
                mgShape="square"
                mgWidth={160}
                mgHeight={160}
              />
            </div>

            <div className="grid grid-cols-4 gap-3 mt-4">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(img.url)}
                  className={`border rounded-lg p-1 ${
                    activeImage === img.url ? "border-[#7424e1]" : ""
                  }`}
                >
                  <img
                    src={resolveImage(img.url)}
                    alt={product.name}
                    className="h-20 object-contain mx-auto rounded-xl"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold">{product.name}</h1>

            {/* PRICE DISPLAY */}

            <div>
              <span className={`text-2xl font-bold ${pricing.color}`}>
                ₹{pricing.price}
              </span>

              {pricing.mrp && pricing.mrp !== pricing.price && (
                <>
                  <span className="line-through text-gray-400 ml-3">
                    ₹{pricing.mrp}
                  </span>

                  {pricing.discount > 0 && (
                    <span className="text-sm ml-2">
                      ({pricing.discount}% OFF)
                    </span>
                  )}
                </>
              )}

              {pricing.label && (
                <p className="text-xs mt-1 text-gray-500">{pricing.label}</p>
              )}
            </div>

            <p className="text-sm text-gray-600">
              Category: {product.category?.name}
            </p>

            {/* <div className="flex items-center gap-3 text-sm"> */}
            {/* <span className="text-gray-600">Quantity</span> */}
            {/* <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden w-fit"> */}
            {/* Minus Button */}
            {/* <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="px-4 py-2 text-xl font-semibold text-gray-700 hover:bg-gray-100 active:scale-90 transition-all duration-150"
                >
                  −
                </button> */}

            {/* Quantity */}
            {/* <span
                  key={quantity}
                  className="px-6 py-2 text-lg font-medium text-black animate-[pop_0.2s_ease]"
                >
                  {quantity}
                </span> */}

            {/* Plus Button */}
            {/* <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="px-4 py-2 text-xl font-semibold text-gray-700 hover:bg-gray-100 active:scale-90 transition-all duration-150"
                >
                  +
                </button> */}
            {/* </div> */}
            {/* </div> */}
            <div className="flex ">
              <div className="w-full max-w-xl bg-white rounded-2xl p-6 shadow-sm border">
                {/* TITLE */}
                <h2 className="text-lg font-semibold mb-4">
                  Please enter the details.
                </h2>

                {/* NAME */}
                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-1 block">
                    Your Name
                  </label>
                  <input
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* PHONE */}
                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-1 block">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    placeholder="9801234567"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* DESIGNATION */}
                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-1 block">
                    Your Designation
                  </label>
                  <input
                    name="designation"
                    placeholder="Your Designation"
                    value={form.designation}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* COMPANY */}
                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-1 block">
                    Your Company
                  </label>
                  <input
                    name="company"
                    placeholder="yourcompany.com"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* EMAIL */}
                <div className="mb-4">
                  <label className="text-sm text-gray-600 mb-1 block">
                    Your Email
                  </label>
                  <input
                    name="email"
                    placeholder="hello@tapmo.in"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* LOGO UPLOAD */}
                <div className="mb-6">
                  <label className="inline-flex items-center gap-2 bg-gray-200 px-5 py-2 rounded-full shadow cursor-pointer hover:bg-gray-300 transition">
                    ⬆️ LOGO / IMAGE
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleLogoChange}
                    />
                  </label>

                  {/* PREVIEW */}
                  {form.logoPreview && (
                    <div className="mt-4">
                      <img
                        src={form.logoPreview}
                        alt="Logo preview"
                        className="h-24 rounded-lg border p-2 object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* SUBMIT */}
                <button
                  disabled={isOutOfStock || (isUpdateMode && !isModified)}
                  onClick={handleOpenModal}
                  className={`w-full py-3 rounded-full font-semibold text-lg shadow-lg transition
  ${
    isOutOfStock
      ? "bg-red-200 text-red-600 cursor-not-allowed"
      : isUpdateMode && !isModified
        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
        : "bg-gradient-to-r from-gray-800 to-black text-white hover:opacity-90 cursor-pointer"
  }`}
                >
                  {isOutOfStock
                    ? "Out of Stock"
                    : isUpdateMode
                      ? "Update Details"
                      : "Submit Details"}
                </button>
              </div>
            </div>
<div className="mt-4">
  <h3 className="text-2xl font-bold text-black mb-3">
    Description
  </h3>

  <div className="space-y-2">
    {product.description.split("\n").map((line, index) => {
      line = line.trim();

      if (!line) return <div key={index} className="h-1" />;

      // Main Heading
      if (line.startsWith("# ")) {
        return (
          <h2
            key={index}
            className="text-3xl font-bold text-black mt-4 mb-1"
          >
            {line.replace("# ", "")}
          </h2>
        );
      }

      // Sub Heading
      if (line.startsWith("## ")) {
        return (
          <h3
            key={index}
            className="text-xl font-semibold text-black mt-3 mb-1"
          >
            {line.replace("## ", "")}
          </h3>
        );
      }

      // Bullet
      if (line.startsWith("- ")) {
        return (
          <li
            key={index}
            className="ml-5 list-disc text-gray-700 leading-7"
          >
            {line.replace("- ", "")}
          </li>
        );
      }

      // Highlight
      if (line.startsWith("* ")) {
        return (
          <p
            key={index}
            className="font-semibold text-black leading-7"
          >
            ✔ {line.replace("* ", "")}
          </p>
        );
      }

      // Bold Label
      const match = line.match(/^\*\*(.*?)\*\*\s*:\s*(.*)$/);

      if (match) {
        return (
          <p key={index} className="text-gray-700 leading-7">
            <span className="font-bold text-black">{match[1]}:</span>{" "}
            {match[2]}
          </p>
        );
      }

      // Normal Text
      return (
        <p key={index} className="text-gray-700 leading-7">
          {line}
        </p>
      );
    })}
  </div>
</div>

            <div className="flex justify-between items-center mt-6">
              {[Icon1, Icon2, Icon3, Icon4].map((icon, i) => (
                <div key={i} className="flex flex-col items-center">
                  <img src={icon} className="mb-2 w-10" />
                  <span className="text-sm font-semibold text-black">
                    Feature
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex items-center gap-2 bg-[#FBE7B2] text-black px-4 py-2 rounded-full text-sm font-medium">
                <span>🚚</span>
                <span>Fast Shipping</span>
              </div>

              <div className="flex items-center gap-2 bg-[#FBE7B2] text-black px-4 py-2 rounded-full text-sm font-medium">
                <span>🎧</span>
                <span>Instant Support</span>
              </div>

              <div className="flex items-center gap-2 bg-[#FBE7B2] text-black px-4 py-2 rounded-full text-sm font-medium">
                <span>📦</span>
                <span>COD Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* <BestSeller /> */}
      </div>
      <RouteGeneratorModal
        onClose={onClose}
        isOpen={isOpen}
        onConfirm={handleRouteConfirm}
      />
    </>
  );
};

export default SingleProduct;
