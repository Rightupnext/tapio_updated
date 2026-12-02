import React from "react";
import { useNavigate } from "react-router-dom"; 
export default function WhyChoose() {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
        What We Promise <br />  We Deliver.
        </h2>

        <h3 className="mt-6 text-2xl font-semibold text-[#7131de]">
          Why Businesses Choose Tapio
        </h3>

        <p className="mt-6 text-gray-600 text-lg leading-relaxed">
          Tapio is a trusted provider of premium NFC smart business cards
          designed for modern professionals. We combine advanced NFC technology
          with sleek, professional design to deliver seamless contact sharing,
          superior durability, and meaningful customer engagement.
        </p>

        <p className="mt-4 text-gray-600 text-lg leading-relaxed">
          Trusted by growing brands and corporate teams, our high-performance
          digital networking solutions help your business stand out in every
          interaction.
        </p>

        <button onClick={() => navigate('/custom-design')} className="mt-8 bg-[#7131de] cursor-pointer hover:bg-[#9262e4] hover:text-white text-white px-8 py-3 rounded-full font-semibold transition-colors duration-300">
  Get Started Today
</button>

      </div>
    </section>
  );
}