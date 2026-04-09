import { Link } from "react-router-dom";
import { Arrow, Check, Share } from "../../Shared/SVG/SvgContainer";

const ServiceCard = ({
  title = "Managed SOC Service",
  description = "24/7 security operations centre monitoring...",
  image,
  step = null,
  htmlBenefits = null,
  showBenefits = true,
  showButton = true,
  buttonText = "Learn More",
  link = "#",
  is_visitSite = false,
  visitSiteButtonText = "Visit Website",
  visitSiteLink = "#"
}) => {
  // Dynamically check if the image already has the base URL
  const imageUrl = image
    ? image.includes(import.meta.env.VITE_IMAGE_BASE_URL)
      ? image // Use the image as it is if it already includes the base URL
      : `${import.meta.env.VITE_IMAGE_BASE_URL}${image}` // Prepend the base URL if it's a relative path
    : null;

  return (
    <div className="rounded-xl shadow-lg p-5 text-center border border-gray-100 mt-5 md:mt-0">
      {imageUrl && (
        <div className="flex justify-center">
          <img src={imageUrl} alt={title} className={is_visitSite ? "h-15 w-auto" : "h-12 w-auto"} />
        </div>
      )}

      {step && (
        <div className="w-12 h-12 bg-secondary-v2 text-white rounded-lg flex items-center justify-center font-bold mx-auto text-2xl">
          {step}
        </div>
      )}

      <div>
        <h6 className="mt-5 mb-3">{title}</h6>
        <p className="my-2 font-light">{description}</p>
        {/* Array-based benefits */}
        {showBenefits && htmlBenefits && (
          <div className="py-1 text-start text-sm text-gray font-light">
            {htmlBenefits
              .match(/<li>(.*?)<\/li>/gs)
              ?.map((item, index) => (
                <div key={index} className="flex justify-start gap-2 my-2">
                  <span><Check /></span>
                  <span>{item.replace(/<\/?li>/g, "").trim()}</span>
                </div>
              ))}
          </div>
        )}

        {showButton && (
          <Link to={link} className="flex justify-center mt-3 text-lg text-primary">
            <span className="me-2">{buttonText}</span>
            <Arrow />
          </Link>
        )}

        {is_visitSite && (
          <a target="_blank" href={visitSiteLink}
            className="p-2 rounded-lg flex justify-center items-center gap-4 text-lg hover:scale-105 cursor-pointer bg-linear-to-b from-primary to-primary-v2 text-white">
            <span className="me-2">{visitSiteButtonText}</span>
            <Share />
          </a>
        )}
      </div>
    </div>
  );
};

export default ServiceCard;