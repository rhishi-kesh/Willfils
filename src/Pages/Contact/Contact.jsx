import React from "react";
import { HashLoader } from "react-spinners";
import Hero from "../../Components/Common/Hero";
import Container from "../../Shared/Container";
import { useGetContactPage } from "../../Hooks/api/cms_api";
import ContactForm from "../../Components/Common/ContactForm";
import ServiceCard from "../../Components/Common/ServiceCard";
import SectionTitle from "../../Components/Common/SectionTitle";
const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const getImageUrl = (image) => `${BASE_URL}${image}`;


const Contact = () => {
  const { data, isPending } = useGetContactPage();
  const pageData = data?.data;

  const heroData = pageData?.hero_section;
  const contactData = pageData?.contact_section;
  const servicesData = pageData?.services_section;

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <HashLoader color="white" />
      </div>
    );
  }

  const contents = servicesData?.items?.map((item) => ({
    id: item.id,
    title: item.service_title,        // ← was item.title
    description: item.service_subtitle, // ← was item.description
    image: getImageUrl(item.service_icon), // ← was item.icon
    showBenefits: false,
    showButton: false,
  })) || [];

  return (
    <>
      <Hero
        title={heroData?.title}
        description={heroData?.description}
        backgroundImage={heroData?.background_image}
      />
      <Container>
        <div className="mt-15">
          <SectionTitle
            title={contactData?.title}
            description={contactData?.subtitle}
            width="60%"
            align="center"
          />
          <div>
            <ContactForm />
          </div>
          <div className="block md:grid grid-cols-1 md:grid-cols-3 gap-5 mt-15 mb-10">
            {contents.map((item) => (
              <ServiceCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </Container>
    </>
  );
};

export default Contact;