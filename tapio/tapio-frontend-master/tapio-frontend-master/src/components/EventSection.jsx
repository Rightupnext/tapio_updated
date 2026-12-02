import React from "react";
import eventImage from "../assets/about.png";
import { useNavigate } from "react-router-dom";
const EventSection = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-[#f3f3f3] py-10 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <div className="text-left">
          <h2 className="text-2xl font-bold text-black leading-snug mb-6">
            Why NFC Smart Business Card <br />
            Are Perfect for Events & <br />
            Seminars?
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Whether you're attending a corporate conference, trade exhibition,
            or networking event,{" "}
            <span className="font-semibold">
              NFC smart business cards
            </span>{" "}
            make connecting effortless. With just a simple tap to a smartphone,
            you can instantly share your contact details — eliminating the need
            for paper cards that can easily be lost or misplaced.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            We specialize in designing{" "}
            <span className="font-semibold">
              NFC smart visiting cards
            </span>{" "}
            tailored to suit diverse professional requirements. Our solutions are ideal for:
          </p>

          <ul className="list-disc pl-6 text-gray-800 space-y-2 mb-8">
            <li>Corporate events</li>
            <li>Seminars & conferences</li>
            <li>Trade shows & exhibitions</li>
          </ul>

          <button onClick={()=>navigate("/custom-design")} className="bg-[#7131de] hover:bg-[#9262e4] cursor-pointer text-white px-5 py-3 rounded-full font-medium transition duration-300">
            CONNECT US FOR MORE INFO
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-full">
          <div className="w-full h-[500px] md:h-[550px] overflow-hidden rounded-xl shadow-lg">
            <img
              src={eventImage}
              alt="NFC Event"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default EventSection;