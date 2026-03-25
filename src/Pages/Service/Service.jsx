import React from "react";
import Hero from "./_Components/Hero";
import CoreService from "./_Components/CoreService";
import SecurityService from "./_Components/SecurityService";
import ServiceStatistics from "./_Components/ServiceStatistics";

const Service = () => {
  return (
    <>
      <Hero />
      <CoreService />
      <SecurityService />
      <ServiceStatistics/>
    </>
  );
};

export default Service;