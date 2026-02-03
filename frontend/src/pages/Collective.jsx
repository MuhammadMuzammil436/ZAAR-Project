import React from "react";

const Collective = () => {
  return (
    <div className="w-full bg-white px-4 sm:px-6 md:px-12 lg:px-24 xl:px-40 py-10">
      <div className="flex flex-col lg:flex-row items-center gap-10">
        {/* Image */}
        <img
          src="https://thehangerpakistan.com/cdn/shop/files/WhatsApp_Image_2025-12-01_at_7.12.25_PM.jpg?v=1764598382&width=900"
          alt=""
          className="w-full lg:w-1/2 h-auto object-cover rounded-2xl"
        />

        {/* Text */}
        <div className="w-full lg:w-1/2">
          <p className="text-base sm:text-lg font-semibold">
            Winter Collection / FW-25 LIVE NOW!
          </p>

          <p className="text-sm sm:text-base md:text-lg font-medium mt-4 leading-relaxed text-gray-700">
            Premium knits, fresh denim, fresh fits in trousers, perfected
            outerwear, new co-ord sets, and refined graphic hoodies—this
            collection took time, built with focus, and made premium yet
            affordable.
            <br />
            <br />
            Hanger was born from a passion to break boundaries in fashion. What
            started as an idea has grown into a family of 100,000+ customers and
            over a million units sold nationwide—building trust and strong
            connections with our community.
            <br />
            <br />
            Our vision is to redefine fashion with creativity, quality, and
            authenticity at its core. We’re excited to announce that{" "}
            <strong>Winter Collection</strong> is now live, featuring crafted
            knits, premium outerwear, redefined denim, fresh fits in trousers,
            and graphic hoodies—where trend meets speed without compromising
            quality.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Collective;
