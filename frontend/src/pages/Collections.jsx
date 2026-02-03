import React from "react";
// import m1 from "../assets/modals/m1.jpg";
import { data } from "../utilities/data";
import { useRef } from "react";

const CardSlider = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -sliderRef.current.offsetWidth,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: sliderRef.current.offsetWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full px-2 sm:px-8 lg:px-24 xl:px-40 py-10">
      {/* Left Arrow */}
      <button
        onClick={scrollLeft}
        className="hidden md:block
          absolute left-2 top-1/2 -translate-y-1/2 z-10
          bg-black text-white p-3 rounded-full
          hover:bg-zinc-800 transition
        "
      >
        <i className="ri-arrow-left-s-line text-2xl"></i>
      </button>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="
          flex gap-6 overflow-x-scroll scroll-smooth
          scrollbar-hide
        "
      >
        {data.map((item) => (
          <div
            key={item.id}
            className="
              min-w-full sm:min-w-[50%] lg:min-w-[33.333%]
              flex-shrink-0
              rounded-4xl overflow-hidden
              group transition-transform duration-300
              hover:-translate-y-2
            "
          >
            {/* Image */}
            <img
              src={item.img}
              alt={item.title}
              className="
                w-100 md:w-150 h-screen
                object-cover
                group-hover:scale-105
                transition-transform duration-300
              "
            />

            {/* Content */}
            <div className="p-6 bg-[#F3F4F6] flex justify-between items-center">
              <h1 className="text-xl font-bold">{item.title}</h1>
              <i className="ri-arrow-right-long-line text-2xl group-hover:translate-x-2 transition"></i>
            </div>
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={scrollRight}
        className="hidden md:block
          absolute right-2 top-1/2 -translate-y-1/2 z-10
          bg-black text-white p-3 rounded-full
          hover:bg-zinc-800 transition
        "
      >
        <i className="ri-arrow-right-s-line text-2xl"></i>
      </button>
    </div>
  );
};

export default CardSlider;
