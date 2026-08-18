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
    <div className="shadow-lg p-2 md:p-6 rounded-2xl grid grid-cols-1 md:grid-cols-2 border border-stone-100 items-center gap-6 bg-white overflow-hidden">

      {/* Text Content Block */}
      <div className={`p-4 md:p-6 flex flex-col justify-center ${reverse ? "md:order-2" : "md:order-1"}`}>
        <h5 className="text-xl md:text-2xl font-bold text-center md:text-left text-stone-900">
          {title}
        </h5>

        <div className="mt-4 font-normal text-stone-600 space-y-4 text-center md:text-left text-sm md:text-base leading-relaxed">
          {Array.isArray(description) ? (
            description.map((para, index) => (
              <p key={index}>{para}</p>
            ))
          ) : (
            <p>{description}</p>
          )}
        </div>

        {isButton && (
          <div className="mt-6 flex justify-center md:justify-start">
            <Button
              text="Get AI Security Assessment"
              variant="primary"
              className="w-full sm:w-auto"
            />
          </div>
        )}
      </div>

      {/* Image Block */}
      <div className={`w-full h-64 md:h-full min-h-[250px] md:min-h-[350px] ${reverse ? "md:order-1" : "md:order-2"}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-full rounded-xl md:rounded-2xl object-contain object-center"
        />
      </div>

    </div>
  );
};

export default HorizontalCard;