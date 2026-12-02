import React from "react";
import Video from "../assets/vid.mp4";
import { useNavigate } from "react-router-dom";
export default function NfcFeatureSection() {
  const navigate = useNavigate();
  return (
    <section className="w-full bg-[#f7f7f7] py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="text-center lg:text-left">
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-4">
            Tap NFC Card and share your Profile
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-6">
            Free Digital Card included with
            <br className="hidden sm:block" />
            your NFC Business card.
          </h2>

          <p className="text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
            We offer a powerful solution that enables you to create a
            custom business profile link and share your business
            information easily across platforms.
          </p>

          <button onClick={()=>navigate("/custom-design")} type="button" className="bg-[#e85b54] hover:bg-[#d94a44] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold tracking-wide transition-all duration-300">
            SEE ALL FEATURES
          </button>
        </div>

        {/* RIGHT VIDEO */}
        <div className="flex justify-center lg:justify-end">
          
          {/* Responsive Phone Container */}
          <div className="
            relative
            w-[260px]
            sm:w-[300px]
            md:w-[340px]
            lg:w-[380px]
            aspect-[9/19]
          ">
            <video
              src={Video}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-contain rounded-[30px]"
            />
          </div>

        </div>

      </div>
    </section>
  );
}