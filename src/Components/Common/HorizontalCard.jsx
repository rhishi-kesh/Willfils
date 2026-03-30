import React from "react";
import Button from "./Button";

const HorizontalCard = ({
  title = "Title",
  description = "Description",
  image,
  reverse = false,
  isButton = false
}) => {
  return (
    <div className="shadow-lg p-1 md:p-4 rounded-lg grid lg:grid-cols-2 border border-stone-100 items-center gap-6">
      
      <div className={`p-5 ${reverse ? "md:order-2" : "md:order-1"}`}>
        <h5 className="text-xl font-semibold text-center md:text-start">{title}</h5>
        <div className="mt-3 md:mt-6 font-light text-[#364153] space-y-3 text-center md:text-start">
          {Array.isArray(description) ? (
            description.map((para, index) => (
              <p key={index}>{para}</p>
            ))
          ) : (
            <p>{description}</p>
          )}
        </div>
        {isButton && (<div className="mt-5">
          <Button
            text="Get AI Security Assessment"
            variant="primary"
          />
        </div>)}
      </div>

      <div className={`${reverse ? "md:order-1" : "md:order-2"}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-full rounded-2xl object-cover"
        />
      </div>
    </div>
  );
};

export default HorizontalCard;