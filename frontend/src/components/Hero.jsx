import React from "react";

const Hero = () => {
    return (
        <section className="relative w-full min-h-[100vh] sm:min-h-screen overflow-hidden">

            {/* Background Image */}
            <img
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1470&auto=format&fit=crop"
                alt="Hero"
                className="absolute inset-0 w-full h-full object-cover"
            />


            {/* Content */}
            <div className="h-screen  relative z-10 flex items-center justify-center  px-4">
                <div className="text-center">
                    <h1
                        className="
              font-light tracking-tight
              text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl
               text-white">
                        Timeless Aesthetics <br />
                        <span className="font-medium">Modern Craft</span>
                    </h1>

                    <p className="mt-6 text-sm sm:text-base md:text-lg text-white/80">
                        Designed for elegance. Crafted for the modern world.
                    </p>

                    {/* CTA */}
                    <div className="mt-10">
                        <button className="text-white px-8 py-3 border border-white text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                            EXPLORE COLLECTION
                        </button>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Hero;
