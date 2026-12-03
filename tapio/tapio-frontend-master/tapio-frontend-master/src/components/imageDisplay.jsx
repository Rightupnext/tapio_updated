import React from "react";
import Cards from "../assets/cards-1mb.jpeg"
const ImageDisplay = () => {
  return (
    <div className="w-full  bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-5xl w-full">
        <div className="">
          <img
            src={Cards}
            alt="NFC Cards"
            className="w-full h-auto rounded-xl object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageDisplay;