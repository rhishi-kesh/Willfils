import React from "react";
import { Link } from "react-router-dom";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import SmallCard from "../../../Components/Common/SmallCard";
import Icon1 from "../../../assets/shild.png";
import Icon2 from "../../../assets/power.png";
import Icon3 from "../../../assets/brain.png";
import Icon4 from "../../../assets/Lock.png";
import Button from "../../../Components/Common/Button";

const data = [
  {
    title: "Managed SOC Service",
    description: "Aggregate logs and telemetry from all sources.",
    icon: Icon1,
    color: "#A10B0C",
  },
  {
    title: "Threat Detection",
    description: "Detect threats in real-time.",
    icon: Icon2,
    color: "#0F2847",
  },
  {
    title: "Incident Response",
    description: "Respond to security incidents quickly.",
    icon: Icon3,
    color: "#FFD00A",
  },
  {
    title: "Incident Response",
    description: "Respond to security incidents quickly.",
    icon: Icon4,
    color: "#6DC4CC",
  },
  {
    title: "Incident Response",
    description: "Respond to security incidents quickly.",
    icon: Icon4,
    color: "#8AC673",
  },
];

const Service = () => {
  return (
    <section className="py-5 md:py-14">
        <Container>
            <SectionTitle
                title="Our Services"
                description="Comprehensive technology solutions designed to drive your business forward"
                width="50%"
                align="center"
            />
            <div className="flex flex-col lg:flex-row justify-between items-center mt-0 lg:mt-12">
              {data.map((item, index) => (
                <SmallCard key={index} {...item} index={index} />
              ))}
            </div>
            <div className="flex justify-center mt-10">
					    <Button text="Explore All Service" to="/service"/>
            </div>
        </Container>
    </section>
  );
};

export default Service;