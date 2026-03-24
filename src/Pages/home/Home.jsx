import React from "react";
import Hero from "./_Components/Hero";
import About from "./_Components/About";
import Service from "./_Components/Service";
import Partner from "./_Components/Partner";
import Blog from "./_Components/Blog";
import Testimonial from "./_Components/Testimonial";
import Demo from "./_Components/Demo";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Service />
      <Partner/>
      <Blog/>
      <Testimonial/>
      <Demo/>
    </>
  );
};

export default Home;