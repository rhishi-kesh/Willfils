import React from "react";
import Demo from "../home/_Components/Demo";
import { HashLoader } from "react-spinners";
import Container from "../../Shared/Container";
import Hero from "../../Components/Common/Hero";
import Slider from "../../Components/Common/Slider";
const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const getImageUrl = (image) => `${BASE_URL}${image}`;
import { useGetPartnerPage } from "../../Hooks/api/cms_api";
import ServiceCard from "../../Components/Common/ServiceCard";
import SectionTitle from "../../Components/Common/SectionTitle";

const Partner = () => {
  const { data, isPending } = useGetPartnerPage();
  const pageData = data?.data;
  const heroData = pageData?.hero_section;
  const partnerSectionData = pageData?.trusted_partners_section;
  const partnerCards = pageData?.trusted_partners || [];
  const demoData = pageData?.sub_footer_section;

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <HashLoader color="white" />
      </div>
    );
  }

  const sliderPartners = partnerSectionData?.items?.map((item) => ({
    name: item.name,
    logo: getImageUrl(item.logo),
    url: item.website_url,
  })) || [];

  const partners = partnerCards.map((item) => ({
    id: item.id,
    title: item.name,
    description: item.subtitle,
    image: getImageUrl(item.logo),
    htmlBenefits: item.description,
    showBenefits: true,
    showButton: false,
    is_visitSite: true,
    visitSiteButtonText: "Visit Website",
    visitSiteLink: item.website_url,
  }));

  return (
    <>
      <Hero
        title={heroData?.title}
        description={heroData?.description}
        backgroundImage={heroData?.background_image}
      />
      <Container>
        <div className="mx-auto w-full md:w-[70%]">
          <Slider partners={sliderPartners} blur={true} />
        </div>

        <div className="mt-10 lg:mt-25 mb-5 md:mb-10">
          <SectionTitle
            title={partnerSectionData?.title}
            description={partnerSectionData?.subtitle}
            width="100%"
            align="center"
          />
        </div>

        <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {partners.map((item) => (
            console.log(item, "partner card data"),
            <ServiceCard key={item.id} {...item} />
          ))}
        </div>

        <div className="w-full">
          <Demo demoData={demoData} />
        </div>
      </Container>
    </>
  );
};

export default Partner;