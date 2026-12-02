import React from "react";
import eventImage from "../assets/logo.png";
import eventImage1 from "../assets/about/about1.avif";
import eventImage2 from "../assets/about/about2.png";
const About = () => {
  return (
    <section className="bg-[#f3f3f3] py-14 px-6">
      <div className="max-w-6xl mx-auto space-y-20">

        {/* ================= ABOUT INTRO ================= */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-black mb-6">
              About Us
            </h2>

            <p className="text-gray-700 leading-relaxed">
              Tapio, established in March 2026, is a flagship product by
              Right UpNext Innovations, specializing in NFC-enabled digital
              business cards designed for modern professionals and businesses.
              Tapio transforms traditional business cards into smart digital
              networking solutions using advanced Near Field Communication
              (NFC) technology.
              <br /><br />
              Users can instantly share contact details, portfolios, and
              social media profiles with a simple tap — enabling seamless,
              paperless, and efficient networking experiences.
            </p>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full">
            <img
              src={eventImage}
              alt="Tapio NFC"
              className="w-full rounded-xl shadow-lg object-contain"
            />
          </div>
        </div>

        {/* ================= CENTER DESCRIPTION ================= */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-black mb-6">
            Smarter Digital Networking
          </h2>

          <p className="text-gray-700 leading-relaxed">
            Tapio is transforming the way professionals connect by replacing
            traditional paper business cards with smart NFC-enabled digital
            cards. With a simple tap, users can instantly share updated
            contact details, portfolios, and social profiles, creating faster,
            more efficient, and environmentally friendly networking
            experiences.
          </p>
        </div>

        {/* ================= CONNECT INSTANTLY ================= */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* TEXT */}
          <div>
            <h3 className="text-2xl font-bold text-black mb-4">
              Connect Instantly
            </h3>

            <p className="text-gray-700 leading-relaxed">
              Tapio transforms networking into a fast and effortless
              experience. A single tap allows professionals to share their
              digital identity, including contact information, portfolios,
              and online presence — anytime, anywhere.
            </p>
          </div>

          {/* IMAGE */}
          <div>
            <img
              src={eventImage1}
              alt="Instant Connect"
              className="w-full rounded-xl shadow-lg object-contain"
            />
          </div>
        </div>

        {/* ================= SUSTAINABILITY ================= */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* IMAGE (LEFT ON DESKTOP) */}
          <div className="order-2 md:order-1">
            <img
              src={eventImage2}
              alt="Sustainable Networking"
              className="w-full rounded-xl shadow-lg object-contain"
            />
          </div>

          {/* TEXT */}
          <div className="order-1 md:order-2">
            <h3 className="text-2xl font-bold text-black mb-4">
              Designed for a Greener Tomorrow
            </h3>

            <p className="text-gray-700 leading-relaxed">
              Built with sustainability in mind, Tapio eliminates the need
              for disposable paper cards. Our digital-first approach reduces
              environmental impact while delivering innovative and
              future-ready networking solutions.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;