import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question: "What is NFC technology ?",
      answer:
        "Near-field communication refers to a set of wireless communication protocols that allows two smartphones to communicate within a few centimetres of each other.",
    },
    {
      question: "What is the Tapio Business Card and how does it work?",
      answer:
        "Tapio business card is a smart card with NFC (Near Field Communication) technology that allows you to share your contact information as well as product and service information with the tap of any NFC enabled smartphone.",
    },
    {
      question:
        "Is the Tapio business card compatible with non-NFC smartphones?",
      answer:
        "No, non-NFC smartphones will not be able to use it, but there will be a QR code to quickly share information.",
    },
    {
      question: "Is it compatible with Android or iOS phones?",
      answer:
        "Yes, it is compatible with both Android and iOS smartphones.",
    },
    {
      question: "Where can I tap the Tapio Card on an iPhone?",
      answer:
        "You can tap the Tapio Card on the top edge of your iPhone, near the camera area. This is where the NFC antenna is located. Make sure the iPhone is unlocked.",
    },
    {
      question:
        "What are the benefits of the smart business card and Tapio Digital card?",
      answer:
        "Users can share contact information and product or service information via email, WhatsApp, text message, social media, and more. Your Tapio Business card becomes useful during business meetings, seminars, and conferences.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-100 py-16 px-4 sm:px-8 lg:px-20">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold mb-8">
          You have question ? <span className="font-semibold">We have answers!</span>
        </h2>

        {/* FAQ List */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md transition-all duration-300"
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left p-3"
              >
                <h3
                  className={`text-lg font-semibold ${
                    activeIndex === index
                      ? "text-[#7131de]"
                      : "text-gray-900"
                  }`}
                >
                  {faq.question}
                </h3>

                <span className="text-[#7131de]">
                  {activeIndex === index ? (
                    <Minus size={22} />
                  ) : (
                    <Plus size={22} />
                  )}
                </span>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  activeIndex === index
                    ? "max-h-40 opacity-100 px-3 pb-6"
                    : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-gray-600 text-left leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}