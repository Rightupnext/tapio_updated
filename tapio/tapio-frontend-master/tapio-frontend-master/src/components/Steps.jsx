import React from "react";
import step1 from "../assets/steps/step1.png"
import step2 from "../assets/steps/step2.png";
import step3 from "../assets/steps/step3.png";

const Steps = () => {
  return (
    <section className="bg-[#f4f4f4] py-25 px-6">
      <div className=" mx-auto text-center">
        
        {/* Top Small Title */}
        <p className="text-sm text-gray-500 mb-3">
          Premium NFC Business Card
        </p>

        {/* Main Heading */}
        <h2 className="text-4xl font-bold text-black mb-6">
          Tap. Share. Connect. in 3 easy steps!
        </h2>

        {/* Description */}
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed mb-16">
          Forget about exchanging and managing stacks of traditional business cards.
          <span className="font-semibold text-black"> Tapio NFC-enabled digital smart business card </span>
          use cutting-edge technology, allowing you to instantly share your contact details,
          social media profiles, and more directly to any smartphone – no app required.
          Revolutionize the way you network with this modern, hassle-free solution.
        </p>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-12">
          
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <div className="w-56 h-56 rounded-full overflow-hidden shadow-lg">
              <img
                src={step1}
                alt="Smart Card"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="mt-8 font-bold text-lg tracking-wide">
              YOUR SMART CARD
            </h3>

            <p className="text-gray-600 text-sm mt-3 px-4 leading-relaxed">
              Create a NFC Business card within minutes. We’ll help you make the
              right design decisions and we’ll print and ship your card in 2 day.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <div className="w-56 h-56 rounded-full overflow-hidden shadow-lg">
              <img
                src={step2}
                alt="Digital Card"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="mt-8 font-bold text-lg tracking-wide">
              YOUR DIGITAL CARD
            </h3>

            <p className="text-gray-600 text-sm mt-3 px-4 leading-relaxed">
              Get your own secure online digital card profile, allowing you to
              connect with your NFC card and use it in any way you’d like.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <div className="w-56 h-56 rounded-full overflow-hidden shadow-lg">
              <img
                src={step3}
                alt="Tap Share Save"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="mt-8 font-bold text-lg tracking-wide">
              TAP, SHARE & SAVE
            </h3>

            <p className="text-gray-600 text-sm mt-3 px-4 leading-relaxed">
              TapMo lets you share your business profile and contact information
              with anyone without the need of app.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Steps;