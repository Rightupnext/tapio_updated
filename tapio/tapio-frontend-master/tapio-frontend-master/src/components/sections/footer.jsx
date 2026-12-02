import React, { useState } from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Main3 from "../../assets/logo2.png";

export default function Footer() {
  const [hoveredLink, setHoveredLink] = useState(null);

  const pages = [
     { name: "HOME", path: "/" },
     { name: "DESIGN YOUR CARD", path: "/custom-design" },
     { name: "CUSTOM UPLOAD", path: "/bulk-upload" },
     { name: "ABOUT", path: "/about-us" },
     { name: "PRODUCT", path: "/collection" },
     { name: "CONTACT", path: "/contact" },
   ];
  const policies = ["Privacy Policy", "Terms & Conditions"];

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        {/* GRID - Mobile: Stack vertically, Tablet: 2 columns, Desktop: 4 equal columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Column 1 - Logo & Description */}
          <div className="space-y-4 sm:space-y-5 sm:col-span-2 lg:col-span-1">
            <img
              src={Main3}
              alt="Coloroom"
              className="
                w-[170px] h-[80px]
                sm:w-[200px] sm:h-auto
                md:w-[260px]
                lg:w-[120px]
                xl:w-[280px] xl:h-[90px]
                object-contain
                transition-transform duration-300
                hover:scale-105
              "
            />

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-md">
              TapioCards NFC – Smart Digital Connections. Instantly share your
              profile with a single tap. No apps, no paper – just seamless
              networking. Upgrade the way you connect and grow.
            </p>
          </div>

          {/* Column 2 – Pages */}
          {/* Pages + Policies Wrapper */}
          <div className="grid grid-cols-2 sm:grid-cols-1 gap-8">
            {/* Pages */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">
                Pages
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {pages.map((page, i) => (
                  <li key={i}>
                    <Link
                      to={page.path}
                      onMouseEnter={() => setHoveredLink(`page-${i}`)}
                      onMouseLeave={() => setHoveredLink(null)}
                      className="text-gray-400 hover:text-[#cd1100] text-sm sm:text-base transition-colors inline-flex items-center"
                    >
                      {hoveredLink === `page-${i}` && (
                        <span className="w-2 h-0.5 bg-[#cd1100] mr-2"></span>
                      )}
                      {page.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4 – Contact */}
       <div className="sm:col-span-2 lg:col-span-1">
  <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">
    CONTACT INFO
  </h3>

  <div className="space-y-5">
    {/* Email */}
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-[#ffb425] flex items-center justify-center flex-shrink-0">
        <Mail className="w-6 h-6 text-white" />
      </div>

      <a
        href={`mailto:${import.meta.env.VITE_EMAIL_ADDRESS}`}
        className="text-gray-400 text-sm sm:text-base hover:text-[#ffb425] transition-colors break-all leading-relaxed"
      >
        {import.meta.env.VITE_EMAIL_ADDRESS}
      </a>
    </div>

    {/* Phone */}
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-[#c82628] flex items-center justify-center flex-shrink-0">
        <Phone className="w-6 h-6 text-white" />
      </div>

      <a
        href={`tel:${import.meta.env.VITE_PHONE_NUMBER}`}
        className="text-gray-400 text-sm sm:text-base hover:text-[#c82628] transition-colors leading-relaxed"
      >
        {import.meta.env.VITE_PHONE_NUMBER}
      </a>
    </div>
  </div>
</div>
        </div>
      </div>

      {/* Gradient Divider */}
      <div className="h-1 bg-gradient-to-r from-[#457a00] via-[#173083] to-[#c82628]"></div>

      {/* Copyright */}
      <div className="bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()}{" "}
              <span className="text-white font-semibold">Tapio</span>. All
              rights reserved.
            </p>

            <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-right">
              Designed & Developed by{" "}
              <a
                href="https://www.rightupnextinnovations.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors font-medium hover:text-blue-500"
              >
                Right UpNext
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
