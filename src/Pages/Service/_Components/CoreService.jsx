import React from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import ServiceCard from "../../../Components/Common/ServiceCard";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const getImageUrl = (image) => `${BASE_URL}${image}`;

const slugToRoute = {
  "managed-soc-service": "/service/soc",
  "security-services": "/service/security",
  "devops-consulting": "/service/devops-consulting",
  "ai-powered-security-solutions": "/service/ai-powered",
  "partner-solution-integration": "/partner", 
};

const CoreService = ({ coreServiceData }) => {
  const services = coreServiceData?.items?.map((item) => ({
    id: item.id,
    title: item.service_title,
    description: item.service_subtitle,
    image: getImageUrl(item.service_icon),
    htmlBenefits: item.service_description,
    showBenefits: true,
    showButton: true,
    link: slugToRoute[item.slug] || "/partner",
  })) || [];

  return (
    <section className="py-5 lg:py-14">
      <Container>
        <SectionTitle
          title={coreServiceData?.title}
          description={coreServiceData?.subtitle}
          width="65%"
          align="center"
        />
        <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((item) => (
            <ServiceCard key={item.id} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CoreService;