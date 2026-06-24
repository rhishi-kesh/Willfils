import React from "react";

const SmallCard = ({
  title = "Title",
  description = "Description",
  icon,
  step,
  color,
  index = 0,
  onLearnMore, // Added prop for click handling
}) => {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`bg-white relative w-full text-start mt-3 shadow-lg lg:shadow-none rounded-2xl lg:rounded-none flex flex-col justify-between`}
    >
      {/* Top Banner for Even Cards */}
      {isEven && (
        <div style={{ backgroundColor: color }} className={`p-6 w-full rounded-tl-2xl rounded-tr-2xl`}></div>
      )}

      {/* Decorative Blur Line */}
      <div className={`bg-linear-to-b from-black to-white blur-[9px] w-px h-full absolute right-0 ${isEven ? "top-10" : "-bottom-10"
        }`}></div>

      {/* Main Content */}
      <div className={`px-4 text-start flex-grow ${isEven ? "pt-18 pb-25" : "pt-25 pb-15"
        }`}>
        {icon && (<img src={icon} alt="" className="my-4" />)}
        {step && (<p className="text-3xl! mb-2 font-bold">{step}</p>)}
        <h6 className="text-xl font-medium">{title}</h6>
        <hr className="my-4" />
        <p className="text-sm text-gray-600 mb-6">{description}</p>

        {/* Learn More Button */}
        <button
          onClick={onLearnMore}
          className="text-sm font-semibold inline-flex items-center gap-1 transition-colors hover:opacity-80 cursor-pointer"
          style={{ color: color || '#000' }} // Uses passed color, defaults to black
        >
          Learn More
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {!isEven && (
        <div style={{ backgroundColor: color }} className={`p-6 w-full rounded-bl-2xl rounded-br-2xl`}></div>
      )}
    </div>
  );
};

export default SmallCard;