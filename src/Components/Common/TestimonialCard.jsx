import React from "react";
import { Star } from "../../Shared/SVG/SvgContainer";

const TestimonialCard = ({
  review,
  star = 5,
  img,
  name,
  position,
  address,
}) => {
  return (
    <div className="rounded-xl shadow-lg p-5 bg-white">

      <div className="flex items-center gap-1">
        {[...Array(star)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-[#FDC700]" />
        ))}
      </div>

      <div className="mt-5 mb-8">
        <p className="font-light text-[#364153] leading-relaxed">
          {review}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div>
          <img
            src={img}
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
          />
        </div>

        <div>
          <p className="font-medium text-black!">{name}</p>
          <p className="text-sm! text-gray-600">{position}</p>
          <p className="text-xs! text-gray-500">{address}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;