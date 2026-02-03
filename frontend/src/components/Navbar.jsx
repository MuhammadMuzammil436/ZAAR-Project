import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <div
        className={`
          w-full h-20 fixed top-0 z-50
          flex items-center justify-between
          bg-white transition-all duration-300
          px-4 sm:px-6 md:px-12 lg:px-24 xl:px-40
          ${scrolled ? "border-b border-gray-200 shadow-sm" : ""}
        `}
      >
        {/* Left */}
        <div className="flex items-center gap-8">
          <h1 className="text-4xl font-semibold">ZAAR</h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-5">
            <li className="text-sm font-base cursor-pointer">SHOP</li>
            <li className="text-sm font-base cursor-pointer">COLLECTIONS</li>
            <li className="text-sm font-base cursor-pointer">ABOUT</li>
          </ul>
        </div>

        {/* Right */}
        <div className="flex items-center gap-6">
          {/* Search (desktop only) */}
          <div className="hidden lg:flex bg-[#F3F4F6] px-4 py-2 rounded-full items-center">
            <i className="ri-search-line text-sm"></i>
            <input
              type="text"
              placeholder="Search collection"
              className="bg-transparent outline-none px-2 text-sm w-40"
            />
          </div>

          <i className="ri-user-line text-xl cursor-pointer"></i>
          <i className="ri-briefcase-line text-xl cursor-pointer"></i>

          {/* Hamburger */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* BACKDROP */}
      <div
        className={`
          fixed inset-0 z-40
          bg-black/40
          transition-opacity duration-300
          ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
        onClick={() => setMenuOpen(false)}
      />

      {/* MOBILE MENU */}
      <div
        className={`
          fixed top-0 right-0 h-full w-[75%] max-w-sm z-50
          bg-white shadow-xl
          transform transition-transform duration-300 ease-in-out
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Close */}
        <div className="flex justify-end p-5">
          <button className="text-2xl" onClick={() => setMenuOpen(false)}>
            ✕
          </button>
        </div>

        {/* Menu Items */}
        <ul className="flex flex-col gap-6 px-8 mt-6">
          <li className="text-lg font-light">SHOP</li>
          <li className="text-lg font-light">COLLECTIONS</li>
          <li className="text-lg font-light">ABOUT</li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
