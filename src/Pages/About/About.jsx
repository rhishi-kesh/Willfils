import React from "react";
import Hero from "../../Components/Common/Hero";
import ServiceCard from "../../Components/Common/ServiceCard";
import Container from "../../Shared/Container";
import HorizontalCard from "../../Components/Common/HorizontalCard";
import SectionTitle from "../../Components/Common/SectionTitle";
import VerticalCard from "../../Components/Common/VerticalCard";
import Slider from "../../Components/Common/Slider";
import { useGetAboutPage } from "../../Hooks/api/cms_api";
import { HashLoader } from "react-spinners";
const getImageUrl = (image) => `${import.meta.env.VITE_IMAGE_BASE_URL}${image}`;

const About = () => {
  const { data, isPending } = useGetAboutPage();
  const pageData = data?.data;

  const heroData = pageData?.hero_section;
  const aboutData = pageData?.about_section;
  const numberData = pageData?.number_section;
  const storyData = pageData?.our_story_section;
  const coreValuesData = pageData?.our_core_values_section;
  const teamData = pageData?.team_section;
  const partnerData = pageData?.trusted_partners_section;

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <HashLoader color="white" />
      </div>
    );
  }

  const contents = aboutData?.items?.map((item) => ({
    title: item.title,
    description: item.description,
    image: getImageUrl(item.icon),
    showBenefits: false,
    showButton: false,
  })) || [];

  const coreValues = coreValuesData?.items?.map((item) => ({
    title: item.title,
    description: item.description,
    image: getImageUrl(item.icon),
    showBenefits: false,
    showButton: false,
  })) || [];

  const teams = teamData?.items?.map((item, index) => ({
    id: index,
    img: getImageUrl(item.avatar_path),
    title: item.name,
    description: item.position,
  })) || [];

  const partners = partnerData?.items?.map((item) => ({
    name: item.name,
    logo: getImageUrl(item.logo),
    url: item.website_url,
  })) || [];

  return (
    <>
      <Hero
        title={heroData?.title}
        description={heroData?.description}
        backgroundImage={heroData?.background_image}
      />
      <Container>
        <div className="block md:grid grid-cols-1 md:grid-cols-2 gap-5 mt-10 md:mt-15 mb-10">
          {contents.map((item, index) => (
            <ServiceCard key={index} {...item} />
          ))}
        </div>

        <div className="shadow-lg w-full bg-white border border-gray/10 text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg text-center">
          {numberData?.items?.map((item, index) => (
            <div key={index}>
              <h3 className="mb-2 md:mb-4">{item.title}</h3>
              <p className="text-stone-400">{item.subtitle}</p>
            </div>
          ))}
        </div>

        <div className="my-10 lg:my-30">
          <HorizontalCard
            title={storyData?.title}
            description={storyData?.description}
            image={getImageUrl(storyData?.image)}
            reverse={false}
          />
        </div>

        <div>
          <SectionTitle
            title={coreValuesData?.title}
            description={coreValuesData?.subtitle}
            width="80%"
            align="center"
          />
          <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5 md:mt-10 mb-10">
            {coreValues.map((item, index) => (
              <ServiceCard key={index} {...item} />
            ))}
          </div>
        </div>

        <div className="my-10 lg:my-30">
          <SectionTitle
            title={teamData?.title}
            description={teamData?.subtitle}
            width="80%"
            align="center"
          />
          <div className="mt-8 block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {teams.map((team) => (
              <VerticalCard
                key={team.id}
                title={team.title}
                description={team.description}
                image={team.img}
                showArrow={false}
              />
            ))}
          </div>
        </div>
      </Container>

      <div className="my-10 lg:my-20">
        <Container>
          <SectionTitle
            title={partnerData?.title}
            description={partnerData?.subtitle}
            width="80%"
            align="center"
          />
        </Container>
        <Slider partners={partners} />
      </div>
    </>
  );
};

export default About;