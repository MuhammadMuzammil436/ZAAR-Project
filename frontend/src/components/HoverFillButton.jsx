export const HoverFillButton = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="relative overflow-hidden px-6 py-4 rounded-full bg-[#F3F4F6] group cursor-pointer"
    >
      {/* Animated background */}
      <span
        className="
          absolute inset-0 bg-black
          transform scale-y-0 origin-bottom
          transition-transform duration-300 ease-in-out
          group-hover:scale-y-100
          group-[&:not(:hover)]:origin-top
        "
      ></span>

      {/* Text */}
      <span className="relative z-10 text-black group-hover:text-white transition-colors duration-300">
        {text}
      </span>
    </button>
  );
};
export const HoverFillButtonCircle = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="relative overflow-hidden px-5 py-4 border-1 border-black rounded-full bg-[#F3F4F6] group cursor-pointer"
    >
      {/* Animated background */}
      <span
        className="
          absolute inset-0 bg-black
          transform scale-y-0 origin-bottom
          transition-transform duration-300 ease-in-out
          group-hover:scale-y-100
          group-[&:not(:hover)]:origin-top
        "
      ></span>

      {/* Text */}
      <span className="relative z-10 text-black group-hover:text-white transition-colors duration-300">
        {text}
      </span>
    </button>
  );
};

