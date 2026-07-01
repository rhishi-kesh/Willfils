import React from "react";
import { FaLinkedinIn } from "react-icons/fa";


const TeamCard = ({
  title = "Title",
  description = "Description",
  image,
}) => {
  return (
    <div className="rounded-2xl shadow-md p-6 bg-white text-center hover:shadow-lg transition-shadow">
      {/* Circular Image */}
      <div className="flex justify-center mb-4 px-5 bg-gray-100 rounded-full w-full mx-auto">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-200">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-contain object-center"
          />
        </div>
      </div>

      {/* Content */}
      <h5 className="font-bold text-lg! mt-4">{title}</h5>

      {/* <p className="text-blue-600 font-semibold text-sm mt-1">{position}</p> */}

      <p className="text-gray-600 text-xs! mt-2 leading-relaxed">
        {description}
      </p>

      {/* LinkedIn Icon */}
      <div className="flex justify-center mt-4 cursor-pointer">
        <FaLinkedinIn />
      </div>
    </div>
  );
};

export default TeamCard;