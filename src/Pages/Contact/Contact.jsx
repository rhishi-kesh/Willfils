import React from "react";
import Hero from "../../Components/Common/Hero";
import Container from "../../Shared/Container";
import SectionTitle from "../../Components/Common/SectionTitle";
import ContactForm from "../../Components/Common/ContactForm";
import ServiceCard from "../../Components/Common/ServiceCard";
import Icon from "../../assets/shild.png";

const contents = [
  {
    title: "Certified Experts",
    description:
      "Our team holds industry certifications including CISSP, CISM, CEH, and cloud security credentials.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "24/7 Monitoring",
    description: "Round-the-clock security operations center monitoring and incident response capabilities.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "Rapid Response",
    description: "Emergency security incidents are addressed within 5 minutes of detection and alerting.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
];

const Contact = () => {
  return (
    <>
      <Hero title = "Let's Secure Your Business Together" description = "Ready to enhance your cybersecurity posture? Our experts are here to help you build a comprehensive defense strategy tailored to your organization." />
      <Container>
        <div className="mt-15">
            <SectionTitle
                title="Ready to Enhance Your Security?"
                description="Get a free security assessment and discover how our managed SOC can protect your organization."
                width="60%"
                align="center"
            />
            
            <div>
                <ContactForm/>
            </div>

            <div className="block md:grid grid-cols-1 md:grid-cols-3 gap-5 mt-15 mb-10">
            {contents.map((item, index) => (
                <ServiceCard key={index} {...item} />
            ))}
        </div>
        </div>
      </Container>
    </>
  );
};

export default Contact;