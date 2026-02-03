import React from "react";
import {HoverFillButton,
  HoverFillButtonCircle,
} from "../components/HoverFillButton";
import TshirtCart from "../components/TshirtCart";

const NewArrivals = () => {
  return (
    <div className="w-full bg-white px-4 sm:px-6 md:px-12 lg:px-24 xl:px-40 py-10">
      <h1 className="text-5xl uppercase font-[500] tracking-tight">
        new arrivals
      </h1>
      <div className="hidden sm:flex justify-between items-center py-5 ">
        <div className="flex justify-center items-center gap-3">
          <HoverFillButton text="Sweater & Cardians" />
          <HoverFillButton text="Sweater & Cardians" />
          <HoverFillButton text="Sweater & Cardians" />
        </div>
        <div className="flex justify-center items-center gap-2">
          <HoverFillButtonCircle text={<i className="ri-arrow-left-s-line text-3xl"></i>} />
          <HoverFillButtonCircle text={<i className="ri-arrow-right-s-line text-3xl"></i>} />
        </div>
      </div>
      <TshirtCart />
    </div>
  );
};

export default NewArrivals;
