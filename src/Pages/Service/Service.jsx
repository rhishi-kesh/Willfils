import React from "react";
import Contact from "./_Components/Contact";
import Hero from "../../Components/Common/Hero";
import CoreService from "./_Components/CoreService";
import SecurityService from "./_Components/SecurityService";
import ServiceStatistics from "./_Components/ServiceStatistics";
import { useGetServicesPage } from "../../Hooks/api/cms_api";
import { HashLoader } from "react-spinners";

const Service = () => {
  const { data, isPending } = useGetServicesPage();
  const pageData = data?.data;
  console.log(pageData);
  

  const heroData = pageData?.hero_section;
  const coreServiceData = pageData?.services_section;
  const securityServiceData = pageData?.comprehensive_services_section;
  const statisticsData = pageData?.number_section;
  const contactData = pageData?.contact_section;

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <HashLoader color="white" />
      </div>
    );
  }

  return (
    <>
      <Hero
        title={heroData?.title}
        description={heroData?.description}
        backgroundImage={heroData?.background_image}
      />
      <CoreService coreServiceData={coreServiceData} />
      <SecurityService securityServiceData={securityServiceData} />
      <ServiceStatistics statisticsData={statisticsData} />
      <Contact contactData={contactData} />
    </>
  );
};

export default Service;