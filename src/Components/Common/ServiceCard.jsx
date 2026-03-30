import React from "react";
import { Arrow, Check, Share } from "../../Shared/SVG/SvgContainer";
import Icon from "../../assets/shild.png"
import { Link } from "react-router-dom";

const ServiceCard = (
    {
        title = "Managed SOC Service",
        description = "24/7 security operations centre monitoring...",
        image,
        step = null,
        benefits = [],  
        showBenefits = true,
        showButton = true, 
        benefitText = true,
        buttonText = "Learn More",
        link = "#",
        is_visitSite = false,
        visitSiteButtonText = "Visit Website",
        visitSiteLink = "#"
    }
) => {
  return (
    <div className="rounded-xl shadow-lg p-5 text-center border border-gray-100 mt-5 md:mt-0">
      {image && (<div className="flex justify-center">
        <img src={image} alt={title} className={is_visitSite ? "h-15 w-auto" : "h-12 w-auto"} />
      </div>)}

      {step && (
        <div className="w-12 h-12 bg-secondary-v2 text-white rounded-lg flex items-center justify-center font-bold mx-auto text-2xl">
          {step}
        </div>
      )}

      <div>
        <h6 className="mt-5 mb-3">{title}</h6>
        <p className="mt-2 font-light">{description}</p>

        {showBenefits && benefits.length > 0 && (
        <div className="py-1">
            {benefitText && (<p className="font-medium">Key Benefits</p>)}
            <ul className="my-2 text-start">
                {benefits.map((item, index) => (
                <li key={index} className="flex justify-start gap-2 text-gray font-light my-2 text-sm md:text-md">
                    <span>
                        <Check/>
                    </span>
                    <span>
                        {item}
                    </span>
                </li>
                ))}
            </ul>
        </div>
        )}

        {showButton && (
        <Link to={link} className="flex justify-center mt-3 text-lg text-primary">
          <span className="me-2">{buttonText}</span>
          <Arrow/>
        </Link>
        )}
        {is_visitSite && (
        <a target="_blank" href={visitSiteLink} className="p-2 rounded-lg flex justify-center items-center gap-4 text-lg hover:scale-105 cursor-pointer bg-linear-to-b from-primary to-primary-v2 text-white">
          <span className="me-2">{visitSiteButtonText}</span>
          <Share/>
        </a>
        )}
      </div>
    </div>
  );
};

export default ServiceCard;