import React from "react";
import Hero from "../../Components/Common/Hero";
import SectionTitle from "../../Components/Common/SectionTitle";
import Container from "../../Shared/Container";
import ContactForm from "../../Components/Common/ContactForm";
import ServiceCard from "../../Components/Common/ServiceCard";
import SmallCard from "../../Components/Common/SmallCard";
import HorizontalCard from "../../Components/Common/HorizontalCard";
import SecurityImage from "../../assets/ai_powered.png";
import { HashLoader } from "react-spinners";
import { useGetServiceDetail } from "../../Hooks/api/cms_api";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const getImageUrl = (image) => `${BASE_URL}${image}`;

const fallbackColors = ["#A10B0C", "#0F2847", "#FFD00A", "#6DC4CC", "#8AC673"];

const AIPoweredService = () => {
  const { data, isPending } = useGetServiceDetail("ai-powered-security-solutions");
  const service = data?.data?.service;

  if (isPending) return <div className="flex items-center justify-center h-screen bg-black"><HashLoader color="white" /></div>;

  // how_to_work_services → SmallCard (the AI process steps)
  const aiProcess = service?.how_to_work_services?.map((item, index) => ({
    id: item.id,
    title: item.how_to_work_title,
    description: item.how_to_work_sub_title,
    step: String(index + 1).padStart(2, "0"),
    color: fallbackColors[index % fallbackColors.length],
  })) || [];

  // sub_services → ServiceCard (AI capabilities)
  const aiCapabilities = service?.sub_services?.map((item) => ({
    id: item.id,
    title: item.sub_service_title,
    description: item.sub_service_sub_title,
    image: getImageUrl(item.sub_service_icon),
    showBenefits: false,
    showButton: false,
  })) || [];

  const serviceValues = service?.service_values || [];

  return (
    <>
      <Hero
        title={service?.hero_title}
        description={service?.hero_description}
        backgroundImage={service?.hero_image}
      />

      <div className="shadow-lg w-full lg:w-[70%] bg-white text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg -mt-5 md:-mt-15 relative z-10">
        {serviceValues.map((item) => (
          <div key={item.id} className="text-center">
            <h3 className="mb-2 md:mb-4">{item.value}</h3>
            <p className="text-stone-400 text-sm!">{item.value_title}</p>
          </div>
        ))}
      </div>

      <Container>
        <div className="mt-10 lg:mt-25 mb-10">
          {/* <HorizontalCard
            title="From Reactive to Predictive Security"
            description={["Traditional, signature-based security tools can't keep up with the volume and sophistication of modern cyber threats.", "Our AI/ML solutions transform your security operations, enabling you to anticipate attacks, automate responses, and focus your human experts on the most critical threats."]}
            image={SecurityImage}
            reverse={false}
            isButton={true}
          /> */}
        </div>

        <div className="mt-10 lg:mt-25 mb-10">
          <SectionTitle
            title={service?.main_section_title}
            description={service?.main_section_subtitle}
            width="100%"
            align="center"
          />
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center mt-12">
          {aiProcess.map((item, index) => (
            <SmallCard key={item.id} {...item} index={index} />
          ))}
        </div>

        <div className="mt-10 lg:mt-25 mb-10">
          <SectionTitle
            title={service?.work_section_title}
            description={service?.work_section_subtitle}
            width="100%"
            align="center"
          />
        </div>

        <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {aiCapabilities.map((item) => (
            <ServiceCard key={item.id} {...item} />
          ))}
        </div>

        <div className="mt-10 lg:mt-25 mb-10">
          <SectionTitle
            title="Harness the Power of AI"
            description="Schedule a demo to see how our AI/ML security solutions can protect your organization."
            width="60%"
            align="center"
          />
        </div>
        <ContactForm />
      </Container>
    </>
  );
};

export default AIPoweredService;