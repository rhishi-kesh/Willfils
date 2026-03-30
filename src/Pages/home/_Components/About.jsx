import React from "react";
import { Link } from "react-router-dom";
import Container from "../../../Shared/Container";
import HorizontalCard from "../../../Components/Common/HorizontalCard";
import Image from "../../../assets/our_story.png"
import SectionTitle from "../../../Components/Common/SectionTitle";

const About = () => {
  return (
    <section className="pt-12 md:pt-30">
        <Container>
            <SectionTitle
                title="About Us"
                description="We combine technical expertise with business acumen to deliver solutions that drive real results."
                width="50%"
                align="center"
            />
            <div className="mt-5 md:mt-12">
                <HorizontalCard 
                    title="Our Story"
                    description="Global New Tech is on a mission to safeguard America's vital government systems in the face of the recent cyberattack surge. A solid Organization defence starts with robust cybersecurity. Through our unparalleled innovation, Global New Tech offers centralized, expert-led services to shield critical applications, respond to threats, and make cybersecurity more cost-effective for all government agencies. We Implement innovative strategies to protect and enable core business operations by providing centralized services with highly skilled resources for cyber threat defence and response."
                    image={Image}
                    reverse={false}
                />
            </div>
        </Container>
    </section>
  );
};

export default About;