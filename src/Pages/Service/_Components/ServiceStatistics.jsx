import React from "react";
import { Link } from "react-router-dom";

import Container from "../../../Shared/Container";

const ServiceStatistics = () => {
  return (
     <section className="py-5 lg:py-14 mt-10">
      <Container>
          <div className="shadow-lg w-full bg-white border border-gray/10 text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg -mt-12 text-center md:text-center">
                <div>
                    <h3 className="mb-2 md:mb-4">500+</h3>
                    <p className="text-stone-400">Client Endpoints Secured</p>
                </div>
                <div>
                    <h3 className="mb-2 md:mb-4">99.9%</h3>
                    <p className="text-stone-400">Uptime Achieve</p>
                </div>
                <div>
                    <h3 className="mb-2 md:mb-4">{"<5min"}</h3>
                    <p className="text-stone-400">Average Response Time</p>
                </div>
                <div>
                    <h3 className="mb-2 md:mb-4">24/7</h3>
                    <p className="text-stone-400">Expert Monitoring</p>
                </div>
          </div>
      </Container>
    </section>
  );
};

export default ServiceStatistics;
