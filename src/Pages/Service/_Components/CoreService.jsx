import React from "react";
import { Link } from "react-router-dom";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import ServiceCard from "../../../Components/Common/ServiceCard";
import Icon from "../../../assets/shild.png"

const services = [
  {
    title: "Managed SOC Service",
    description:
      "24/7 security operations centre monitoring with expert analysts.",
    image: Icon,
    benefits: [
      "Reduce security incidents by 90%",
      "5-minute average response time",
      "Expert-level security without hiring costs",
      "Complete audit trail for compliance",
    ],
    showBenefits: true,
    showButton: true,
    link: "/service/soc"
  },
  {
    title: "DevOps Consulting",
    description: "Streamline your development operations with secure, scalable infrastructure and CI/CD",
    image: Icon,
    benefits: [
        "Deploy securely 10x faster",
        "Reduce security vulnerabilities in code",
        "Automate compliance requirements",
        "Scale infrastructure securely"
    ],
    showBenefits: true,
    showButton: true,
    link: "/service/devops-consulting"
  },
  {
    title: "AI-Powered Security Solutions",
    description: "Advanced artificial intelligence and machine learning solutions for predictive threat analysis.",
    image: Icon,
    benefits: [
        "Detect unknown threats before they cause",
        "Reduce false positives by 80%",
        "Automate 70% of routine security tasks",
        "Predict attacks before they happen"
    ],
    showBenefits: true,
    showButton: true,
    link: "/service/ai-powered"
  },
  {
    title: "Security Services",
    description: "Comprehensive cybersecurity solutions covering identity, network, cloud, compliance, and employee training.",
    image: Icon,
    benefits: [
        "Complete security coverage across all layers",
        "Expert implementation and management",
        "Meet regulatory compliance requirements",
        "Transform employees into security assets"
    ],
    showBenefits: true,
    showButton: true,
    link: "/service/security"
  },
  {
    title: "Partner Solution Integration",
    description: "Best-in-class cybersecurity solutions from leading vendors, integrated and optimized for your needs.",
    image: Icon,
    benefits: [
        "Best-of-breed security stack",
        "Unified security management",
        "Vendor relationship management",
        "Ongoing support and optimization"
    ],
    showBenefits: true,
    showButton: true,
    link: "/partner"
  },
];

const CoreService = () => {
  return (
    <section className="py-5 lg:py-14">
        <Container>
            <SectionTitle
                title="Our Core Service Offerings"
                description="From managed security operations to AI-powered threat detection, we provide enterprise-grade protection tailored to your business needs."
                width="65%"
                align="center"
            />
            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {services.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>
        </Container>
    </section>
  );
};

export default CoreService;