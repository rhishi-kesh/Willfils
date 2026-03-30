import React from "react";

const SmallCard = ({
  title = "Title",
  description = "Description",
  icon,
  step,
  color,
  index = 0,
}) => {
  const isEven = index % 2 === 0;

  return (
    <div
      className={`bg-white relative w-full text-start mt-3 shadow-lg lg:shadow-none rounded-2xl lg:rounded-none`}
    >
      {isEven && (
        <div style={{ backgroundColor: color }} className={`p-6 w-full rounded-tl-2xl rounded-tr-2xl`}></div>
      )}

      <div className={`bg-linear-to-b from-black to-white blur-[9px] w-px h-full absolute right-0 ${
        isEven ? "top-10" : "-bottom-10"
      }`}></div>

      <div className={`px-4 text-start ${
        isEven ? "pt-18 pb-25" : "pt-25 pb-15"
      }`}>
        {icon && (<img src={icon} alt="" className="my-4" />) }
        {step && (<p className="text-3xl! mb-2 font-bold">{step}</p>)}
        <h6 className="text-xl font-medium">{title}</h6>
        <hr className="my-4" />
        <p className="text-sm">{description}</p>
      </div>

      {!isEven && (
        <div style={{ backgroundColor: color }}  className={`p-6 w-full rounded-bl-2xl rounded-br-2xl`}></div>
      )}
    </div>
  );
};

export default SmallCard;