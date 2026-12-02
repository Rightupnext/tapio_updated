// src/components/gifting/GiftEnquiryForm.jsx
import { useState } from "react";
import InputField from "../ui/input";
import Button from "../ui/Button";

const fields = [
  {
    name: "name",
    label: "Name",
    placeholder: "Name",
    required: true,
  },
  {
    name: "phone",
    label: "Phone Number",
    placeholder: "Phone Number",
    required: true,
    prefix: "IN",
  },
  {
    name: "quantity",
    label: "No of gift sets / Boxes you are looking for",
    placeholder: "No of gift sets / Boxes you are looking for",
    required: true,
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Email",
    required: true,
    type: "email",
  },
];

export default function GiftEnquiryForm() {
  const [formData, setFormData] = useState({});

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log("Form Data:", formData);
  };

  return (
    <div className="bg-[#f9fbf1] py-16 px-4">
      <div className="max-w-xl mx-auto">
        <div className="space-y-5">
          {fields.map((field) => (
            <InputField
              key={field.name}
              label={field.label}
              required={field.required}
              placeholder={field.placeholder}
              type={field.type}
              prefix={field.prefix}
              value={formData[field.name] || ""}
              onChange={(e) =>
                handleChange(field.name, e.target.value)
              }
            />
          ))}

        <div className="pt-6 flex justify-center">
  <Button
    onClick={handleSubmit}
    className="w-[220px]"
  >
    SUBMIT
  </Button>
</div>

        </div>
      </div>
    </div>
  );
}
