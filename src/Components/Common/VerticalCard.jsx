import React from "react";
import { Link } from "react-router-dom";
import { Arrow } from "../../Shared/SVG/SvgContainer";

const VerticalCard = ({
  title = "Title",
  description = "Description",
  image,
  showArrow = true,
  to = "/"
}) => {
  return (
    <div className="rounded-xl shadow-lg max-h-100">
      <div>
        <img
          src={image}
          alt={title}
          className="w-full max-h-50 rounded-xl object-cover object-center"
        />
      </div>

      <div className={`p-5`}>
        <h6>{title}</h6>
        <p className="mt-2 font-light">{description}</p>
        {showArrow && <Link
          to={to}
          className="flex justify-start mt-3 text-lg text-primary"
        >
          <span className="me-3">Learn More </span>
          <Arrow />
        </Link>}
      </div>
    </div>
  );
};

export default VerticalCard;