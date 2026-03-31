import React from "react";
import Hero from "./_Components/Hero";
import About from "./_Components/About";
import Service from "./_Components/Service";
import Partner from "./_Components/Partner";
import Blog from "./_Components/Blog";
import Testimonial from "./_Components/Testimonial";
import Demo from "./_Components/Demo";
import { useGetHomePage } from "../../Hooks/api/cms_api";

const Home = () => {
    const {data, isPending} = useGetHomePage();
    const heroData = data?.data?.hero_section;
    const aboutData = data?.data?.about_section;
    
  return (
    <>
      <Hero heroData={heroData} />
      <About aboutData={aboutData} />
      <Service />
      <Partner/>
      <Blog/>
      <Testimonial/>
      <Demo/>
    </>
  );
};

export default Home;