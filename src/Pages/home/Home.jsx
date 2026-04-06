import React from "react";
import Hero from "./_Components/Hero";
import Blog from "./_Components/Blog";
import Demo from "./_Components/Demo";
import About from "./_Components/About";
import Service from "./_Components/Service";
import { HashLoader } from "react-spinners";
import Partner from "./_Components/Partner";
import Testimonial from "./_Components/Testimonial";
import { useGetHomePage } from "../../Hooks/api/cms_api";

const Home = () => {
  const { data, isPending } = useGetHomePage();
  const pageData = data?.data;
  const heroData = pageData?.hero_section;
  const aboutData = pageData?.about_section;
  const serviceData = pageData?.services_section;
  const blogData = pageData?.blog_section;
  const testimonialData = pageData?.testimonials_section;
  const partnerData = pageData?.trusted_partners_section;
  const demoData = pageData?.sub_footer_section;


  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <HashLoader color="white" />
      </div>
    );
  }

  return (
    <>
      <Hero heroData={heroData} />
      <About aboutData={aboutData} />
      <Service serviceData={serviceData} />
      
      <Partner partnerData={partnerData} />
      <Blog blogData={blogData} />
      <Testimonial testimonialData={testimonialData} />
      <Demo demoData={demoData} />
    </>
  );
};

export default Home;