import React from "react";
import Container from "../../Shared/Container";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

const Hero = ({
  title = "Enterprise Cybersecurity Services",
  description = "Comprehensive security solutions designed to protect your business from evolving cyber threats with 24/7 monitoring, AI-powered detection, and expert response capabilities.",
  backgroundImage = null,
}) => {
  const bgImage = backgroundImage ? `${BASE_URL}${backgroundImage}` : null;

  return (
    <header
      className="hero-bg text-center relative bg-cover bg-position-[23%] md:bg-bottom text-white"
      style={bgImage ? { backgroundImage: `url(${bgImage})` } : {}}
    >
      <Container>
        <div className="py-10 lg:py-20 lg:pt-60 pb-10 lg:pb-40">
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-medium">{title}</h2>
          <p className="text-lg py-4 md:py-8 text-white! w-full md:w-[70%] mx-auto">{description}</p>
        </div>
      </Container>
    </header>
  );
};

export default Hero;