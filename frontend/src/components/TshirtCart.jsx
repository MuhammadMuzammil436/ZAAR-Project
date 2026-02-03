import React, { useState } from "react";

const TshirtCart = () => {
  const [direction, setDirection] = useState("center");
  const handleMouseMove = (e) => {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;

    if (x < width / 2) {
      setDirection("left");
    } else {
      setDirection("right");
    }
  };

  const handleMouseLeave = () => {
    setDirection("center");
  };
  return (
    <div className="sm:w-120 h-190 flex flex-col my-5">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative overflow-hidden rounded-2xl group"
      >
        {/* Badges */}
        <span className="absolute top-5 left-5 z-20 bg-black text-white text-sm px-4 py-1 rounded-full">
          Save 10%
        </span>

        <span className="absolute top-5 right-5 z-20 bg-white text-black text-sm px-4 py-1 rounded-full flex items-center gap-1">
          <i className="ri-star-s-fill text-yellow-500 text-lg"></i> 5.0
        </span>

        {/* Images */}
        <div
          className={`
          flex w-[200%] h-full transition-transform duration-500 ease-in-out
          ${direction === "right" ? "-translate-x-1/2" : "translate-x-0"}
        `}
        >
          <img
            src="https://thehangerpakistan.com/cdn/shop/files/279C9977-ED37-4C31-84E2-C0F8F791D82E.jpg?v=1764282790&width=1080"
            className="w-full h-full object-contain"
            alt=""
          />
          <img
            src="https://thehangerpakistan.com/cdn/shop/files/279C9977-ED37-4C31-84E2-C0F8F791D82E.jpg?v=1764282790&width=1080"
            className="w-full h-full object-contain"
            alt=""
          />
        </div>
      </div>
      <div className="mt-5 flex justify-between">
        <h6 className="text-xl">Washed Cable Knit Sweater</h6>
        <div>
          <p className="text-sm">Rs.6000.00</p>
          <p className="relative text-sm inline-block text-gray-500">
            Rs.6000.00
            <span className="absolute inset-0 pointer-events-none">
              <span className="absolute top-0 right-0 w-[100%] h-[1px] bg-red-500 rotate-[-15deg] origin-top-right"></span>
            </span>
          </p>
        </div>
      </div>
      <span className="w-5 h-5 bg-gray-400 mb-2 rounded-full"></span>
    </div>
  );
};

export default TshirtCart;
