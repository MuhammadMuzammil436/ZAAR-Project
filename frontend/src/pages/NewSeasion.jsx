import React from 'react'

const NewSeasion = () => {
    return (
        <div className="w-full py-16 sm:py-20">
            <div className="mx-auto px-4 sm:px-6 md:px-12 lg:px-24 xl:px-40">
                <h2 className="uppercase font-light md:font-thin text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-wider md:tracking-[0.1em]">
                    New Season
                </h2>
                <div className="flex justify-between gap-4 mt-6 items-center">
                    <p className="text-xs sm:text-sm md:text-base text-gray-400 text-center">
                        ESSENTIAL PIECES FOR THE MODERN WARDROBE
                    </p>

                    <a
                        href="#"
                        className="uppercase tracking-[0.1em] font-medium underline underline-offset-6 text-sm text-center sm:text-right">
                        view all
                    </a>

                </div>

            </div>
        </div>
    )
}

export default NewSeasion