export default function ShippingAddressForm({ form, setForm }) {
  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const inputClass =
    "w-full border border-gray-200 bg-[#fdfcfa] rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition placeholder-gray-300";

  const labelClass = "block text-sm font-medium text-gray-600 mb-1.5";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sm:p-7">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-5">
        <span className="text-xl">🚚</span>
        <h2 className="text-lg font-bold text-gray-900">Shipping Address</h2>
      </div>

      <div className="flex flex-col gap-4">
        {/* Full Name */}
        <div>
          <label className={labelClass}>Full Name</label>
          <input
            name="fullName"
            value={form.fullName ?? ""}
            onChange={handleChange}
            placeholder="John Doe"
            className={inputClass}
          />
        </div>

        {/* Phone + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Phone Number</label>
            <input
              name="phone"
              value={form.phone ?? ""}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Email (Optional)</label>
            <input
              name="email"
              value={form.email ?? ""}
              onChange={handleChange}
              placeholder="john@example.com"
              className={inputClass}
            />
          </div>
        </div>

        {/* Address Line 1 */}
        <div>
          <label className={labelClass}>Address Line 1</label>
          <input
            name="addressLine1"
            value={form.addressLine1 ?? ""}
            onChange={handleChange}
            placeholder="House No, Street, Landmark"
            className={inputClass}
          />
        </div>

        {/* Address Line 2 */}
        <div>
          <label className={labelClass}>Address Line 2</label>
          <input
            name="addressLine2"
            value={form.addressLine2 ?? ""}
            onChange={handleChange}
            placeholder="Apartment, suite, unit (optional)"
            className={inputClass}
          />
        </div>

        {/* City + State */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>City</label>
            <input
              name="city"
              value={form.city ?? ""}
              onChange={handleChange}
              placeholder="Mumbai"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>State</label>
            <input
              name="state"
              value={form.state ?? ""}
              onChange={handleChange}
              placeholder="Maharashtra"
              className={inputClass}
            />
          </div>
        </div>

        {/* Pincode + Country */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Pincode</label>
            <input
              name="pincode"
              value={form.pincode ?? ""}
              onChange={handleChange}
              placeholder="400001"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Country</label>
            <select
              name="country"
              value={form.country ?? "India"}
              onChange={handleChange}
              className={inputClass + " cursor-pointer"}
            >
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
              <option>UAE</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}