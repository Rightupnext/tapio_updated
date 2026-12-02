import { CircleDotDashed } from "lucide-react";
import React from "react";

const PrimaryNavbar = () => {
  const messages = [
    "Tap. Share. Connect — Smart NFC Business Cards",
    "Instant Contact Sharing with NFC & QR Technology",
    "Lifetime Digital Profile Access with Every Card",
    "Premium Metal NFC Cards for Professionals",
    "Customize Your NFC Card with Logo & Branding",
    "Trusted by 10,000+ Professionals & Businesses",
  ];

  return (
    <div className="bg-black text-white text-sm py-2 overflow-hidden border-b border-[#7424e1]">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {/* First set */}
        {messages.map((message, index) => (
          <span key={`a-${index}`} className="inline-flex items-center px-8">
            {message}

            <CircleDotDashed className="mx-4 text-[#7424e1]" />
          </span>
        ))}

        {/* Duplicate set for seamless loop */}
        {messages.map((message, index) => (
          <span key={`b-${index}`} className="inline-flex items-center px-8">
            {message}
            <CircleDotDashed className="mx-4 text-[#7424e1]" />
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default PrimaryNavbar;
