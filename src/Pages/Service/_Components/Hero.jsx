import React from "react";
import { Link } from "react-router-dom";
import HeroBG from "../../../assets/heroBg2.jpg";
import Container from "../../../Shared/Container";
import Button from "../../../Components/Common/Button";
import { Check } from "../../../Shared/SVG/SvgContainer";

const Hero = () => {
  return (
    <header className="hero-bg text-center relative bg-cover bg-bottom text-white"
  style={{ backgroundImage: `url(${HeroBG})` }}>
      <Container>
          <div className="py-20 md:pt-60 pb-40">
            <h2 className="text-3xl md:text-7xl font-medium">Enterprise Cybersecurity Services</h2>
            <p className="text-lg py-4 md:py-8 text-white! w-full md:w-[70%] mx-auto">Comprehensive security solutions designed to protect your business from evolving cyber threats with 24/7 monitoring, AI-powered detection, and expert response capabilities.</p>
          </div>
      </Container>
    </header>
  );
};

export default Hero;
