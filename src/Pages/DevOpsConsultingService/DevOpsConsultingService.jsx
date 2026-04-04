import React from "react";
import Hero from "../../Components/Common/Hero";
import SectionTitle from "../../Components/Common/SectionTitle";
import Container from "../../Shared/Container";
import ContactForm from "../../Components/Common/ContactForm";
import ServiceCard from "../../Components/Common/ServiceCard";
import TechnologySlider from "../../Components/Common/TechnologySlider";
import { HashLoader } from "react-spinners";
import { useGetServiceDetail } from "../../Hooks/api/cms_api";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const getImageUrl = (image) => `${BASE_URL}${image}`;

const DevOpsConsultingService = () => {
  const { data, isPending } = useGetServiceDetail("devops-consulting");
  const service = data?.data?.service;
  const technologies = data?.data?.technologies || [];

  if (isPending) return <div className="flex items-center justify-center h-screen bg-black"><HashLoader color="white" /></div>;

  const devOpsServices = service?.sub_services?.map((item) => ({
    id: item.id,
    title: item.sub_service_title,
    description: item.sub_service_sub_title,
    image: getImageUrl(item.sub_service_icon),
    htmlBenefits: item.sub_service_description,
    showBenefits: !!item.sub_service_description,
    showButton: false,
  })) || [];

  const devOpsProcess = service?.how_to_work_services?.map((item) => ({
    id: item.id,
    title: item.how_to_work_title,
    description: item.how_to_work_sub_title,
    image: getImageUrl(item.how_to_work_icon),
    showBenefits: false,
    showButton: false,
  })) || [];

  const technologyList = technologies.map((tech) => ({
    title: tech.title,
    image: getImageUrl(tech.icon),
  }));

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
            <p className="text-black! font-medium">{item.value_title}</p>
            <p className="text-stone-400 text-sm!">{item.value_sub_title}</p>
          </div>
        ))}
      </div>

      <Container>
        <div className="mt-10 lg:mt-25 mb-10">
          <SectionTitle
            title={service?.main_section_title}
            description={service?.main_section_subtitle}
            width="100%"
            align="center"
          />
        </div>

        <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {devOpsServices.map((item) => (
            <ServiceCard key={item.id} {...item} />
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

        <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {devOpsProcess.map((item) => (
            <ServiceCard key={item.id} {...item} />
          ))}
        </div>

        <div className="mt-10 lg:mt-25 mb-10">
          <SectionTitle
            title="Technologies We Specialize In"
            description="Industry-leading tools and platforms for modern DevOps"
            width="100%"
            align="center"
          />
        </div>
      </Container>

      <TechnologySlider technology={technologyList} />

      <Container>
        <div className="mt-10 lg:mt-25 mb-10">
          <SectionTitle
            title="Schedule Your DevOps Consultation"
            description="Our DevOps experts will evaluate your current processes and design a tailored solution for your organization."
            width="100%"
            align="center"
          />
        </div>
        <ContactForm />
      </Container>
    </>
  );
};

export default DevOpsConsultingService;