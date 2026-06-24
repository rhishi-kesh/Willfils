import React from "react";
import Hero from "../../Components/Common/Hero";
import ServiceCard from "../../Components/Common/ServiceCard";
import Container from "../../Shared/Container";
import Icon from "../../assets/shild.png";
import HorizontalCard from "../../Components/Common/HorizontalCard";
import Image from "../../assets/our_story.png";
import SectionTitle from "../../Components/Common/SectionTitle";
import VerticalCard from "../../Components/Common/VerticalCard";

import Slider from "../../Components/Common/Slider";
import { useGetAboutPage } from "../../Hooks/api/cms_api";
import { HashLoader } from "react-spinners";
import TeamCard from "../../Components/Common/TeamCard";





const About = () => {
  const { data, error, isLoading } = useGetAboutPage();


  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <HashLoader color="white" />
      </div>
    );
  }

  if (error) {
    return <div>Error loading content.</div>;
  }
  const partners = data?.data?.trusted_partners_section?.items.map((partner) => {
    const logoUrl = `${import.meta.env.VITE_IMAGE_BASE_URL}${partner.logo}`;
    return {
      name: partner.name,
      logo: logoUrl,
      url: partner.website_url
    };
  });
  return (
    <>
      <Hero
        title={data?.data?.hero_section?.title || "About Us"}
        description={
          data?.data?.hero_section?.description ||
          "Global New Tech has been at the forefront of cybersecurity innovation, providing managed SOC services, AI-powered solutions, and DevOps consulting to organizations worldwide."
        }
        backgroundImage={data?.data?.hero_section?.background_image || null}
      />

      <Container>
        <div className="block md:grid grid-cols-1 md:grid-cols-2 gap-5 mt-10 md:mt-15 mb-10">
          {data?.data?.about_section?.items.map((item, index) => (
            <ServiceCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.icon}
              showBenefits={false}
              showButton={false}
            />
          ))}
        </div>

        <div className="shadow-lg w-full bg-white border border-gray/10 text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg text-center">
          {data?.data?.number_section?.items.map((item, index) => (
            <div key={index}>
              <h3 className="mb-2 md:mb-4">{item.title}</h3>
              <p className="text-stone-400">{item.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="my-10 lg:my-30">
          <HorizontalCard
            title={data?.data?.our_story_section?.title || "Our Story"}
            description={
              data?.data?.our_story_section?.description ||
              "Global New Tech is on a mission to safeguard America's vital government systems in the face of the recent cyberattack surge. A solid Organization defence starts with robust cybersecurity. Through our unparalleled innovation, Global New Tech offers centralized, expert-led services to shield critical applications, respond to threats, and make cybersecurity more cost-effective for all government agencies. We Implement innovative strategies to protect and enable core business operations by providing centralized services with highly skilled resources for cyber threat defence and response."
            }
            image={`${import.meta.env.VITE_IMAGE_BASE_URL}${data?.data?.our_story_section?.image || Image}`}
            reverse={false}
          />
        </div>

        <div>
          <SectionTitle
            title={data?.data?.our_core_values_section?.title || "Our Core Value"}
            description={
              data?.data?.our_core_values_section?.subtitle ||
              "The principles that guide our approach to cybersecurity and client relationships"
            }
            width="80%"
            align="center"
          />

          <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5 md:mt-10 mb-10">
            {data?.data?.our_core_values_section?.items.map((item, index) => (
              <ServiceCard
                key={index}
                title={item.title}
                description={item.description}
                image={item.icon}
                showBenefits={false} // As there's no benefit data, we set it to false
                showButton={false}   // Adjust according to requirements
              />
            ))}
          </div>
        </div>

        <div className="my-10 lg:my-30 bg-gray-50 p-10">
          <SectionTitle
            title={data?.data?.team_section?.title || "Meet Our Leadership Team"}
            description={
              data?.data?.team_section?.subtitle ||
              "Meet the experts driving our success"
            }
            width="80%"
            align="center"
          />
          <div className="mt-8 block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {data?.data?.team_section?.items.map((team, index) => (
              <TeamCard
                key={index}
                title={team.name}
                description={team.position}
                image={`${import.meta.env.VITE_IMAGE_BASE_URL}${team.avatar_path}`}
                showArrow={false}
              />
            ))}
          </div>
        </div>
      </Container>

      <div className="my-10 lg:my-20">
        <Container>
          <SectionTitle
            title={data?.data?.trusted_partners_section?.title || "Our Trusted Partner Ecosystem"}
            description={
              data?.data?.trusted_partners_section?.subtitle ||
              "We integrate and resell solutions from industry-leading cybersecurity vendors to provide you with a best-in-class, unified security posture."
            }
            width="80%"
            align="center"
          />
        </Container>
        <div className="w-3/5 mx-auto">
          <Slider partners={partners} blur={true} />
        </div>
      </div>
    </>
  );
};

export default About;