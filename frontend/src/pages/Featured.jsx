import React from "react";

const Featured = () => {
    return (
        <section className="w-full bg-[#F3F4F6] py-16 sm:py-20">
            {/* Container */}
            <div className="mx-auto px-4 sm:px-6 md:px-12 lg:px-24 xl:px-40">
                {/* Small heading */}
                <h6
                    className="
            uppercase text-center tracking-[0.3em]
            text-xs sm:text-sm md:text-base
            leading-6 sm:leading-7 md:leading-8
          "
                >
                    curated curations
                </h6>

                {/* Main heading */}
                <h2 className="
          text-center font-light md:font-thin mt-4
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl
          tracking-wider">
                    Featured Categories
                </h2>

                {/* Spacer for future cards */}
                <div className="w-full mt-14">
                    <div className="
    flex flex-col gap-5
    md:flex-row
  ">

                        {/* Left image */}
                        <div className="w-full md:w-1/2 md:h-[700px] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=880&auto=format&fit=crop"
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Right stacked images */}
                        <div className="w-full md:w-1/2 flex flex-col gap-5">

                            <div className="w-full md:h-[340px] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=1469&auto=format&fit=crop"
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <div className="w-full md:h-[340px] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1666358070730-c48ebce3b5ed?q=80&w=1470&auto=format&fit=crop"
                                    alt=""
                                    className="w-full h-full object-cover"
                                />
                            </div>

                        </div>
                    </div>
                </div>


            </div>
        </section>
    );
};

export default Featured;
