import React from "react";
import Container from "../../../Shared/Container";
import ServiceCard from "../../../Components/Common/ServiceCard";
import SectionTitle from "../../../Components/Common/SectionTitle";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const getImageUrl = (image) => image ? `${BASE_URL}${image}` : null;

const SecurityService = ({ securityServiceData }) => {
  const services = securityServiceData?.items?.map((item) => ({
    id: item.id,
    title: item.title,
    description: item.short_description,
    image: getImageUrl(item.icon),
    htmlBenefits: item.description,
    showBenefits: !!item.description,
    showButton: false,
  })) || [];

  return (
    <section className="py-5 lg:py-14">
      <Container>
        <SectionTitle
          title={securityServiceData?.title}
          description={securityServiceData?.subtitle}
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

export default SecurityService;