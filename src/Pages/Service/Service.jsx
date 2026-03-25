import React from "react";
import CoreService from "./_Components/CoreService";
import SecurityService from "./_Components/SecurityService";
import ServiceStatistics from "./_Components/ServiceStatistics";
import Contact from "./_Components/Contact";
import Hero from "../../Components/Common/Hero";

const Service = () => {
  return (
    <>
      <Hero title = "Enterprise Cybersecurity Services" description = "Comprehensive security solutions designed to protect your business from evolving cyber threats with 24/7 monitoring, AI-powered detection, and expert response capabilities." />
      <CoreService />
      <SecurityService />
      <ServiceStatistics/>
      <Contact/>
    </>
  );
};

export default Service;