import React from "react";
import { useNavigate } from "react-router-dom";
import Container from "../../../Shared/Container";
import Icon1 from "../../../assets/shild.png";
import Icon2 from "../../../assets/power.png";
import Button from "../../../Components/Common/Button";
import Icon3 from "../../../assets/brain.png";
import Icon4 from "../../../assets/Lock.png";
import SectionTitle from "../../../Components/Common/SectionTitle";
import SmallCard from "../../../Components/Common/SmallCard";

const imageBaseUrl = import.meta.env.VITE_IMAGE_BASE_URL;

// Match your exact slug routing configuration structure
const slugToRoute = {
  "managed-soc-service": "/service/soc",
  "security-services": "/service/security",
  "devops-consulting": "/service/devops-consulting",
  "ai-powered-security-solutions": "/service/ai-powered",
  "partner-solution-integration": "/partner",
};

const fallbackColors = ["#A10B0C", "#0F2847", "#FFD00A", "#6DC4CC", "#2D6A4F"];

const fallbackData = [
  { title: "Managed SOC Service", description: "Aggregate logs and telemetry from all sources.", icon: Icon1, color: "#A10B0C", link: "/service/soc" },
  { title: "Threat Detection", description: "Detect threats in real-time.", icon: Icon2, color: "#0F2847", link: "/service/security" },
  { title: "Incident Response", description: "Respond to security incidents quickly.", icon: Icon3, color: "#FFD00A", link: "/service/ai-powered" },
  { title: "Security Protection", description: "Protect systems from vulnerabilities.", icon: Icon4, color: "#6DC4CC", link: "/partner" },
];

const Service = ({ serviceData }) => {
  const navigate = useNavigate();
  const apiItems = serviceData?.items?.filter(Boolean);

  const mappedItems = apiItems?.length
    ? apiItems.map((item, index) => ({
      title: item.service_title,
      description: item.service_subtitle,
      icon: item.service_icon ? `${imageBaseUrl}${item.service_icon}` : Icon1,
      color: fallbackColors[index % fallbackColors.length],
      link: slugToRoute[item.slug] || "/partner",
    }))
    : fallbackData;

  return (
    <section className="py-5 md:py-14">
      <Container>
        <SectionTitle
          title={serviceData?.title || "Our Services"}
          description={serviceData?.subtitle || "Comprehensive technology solutions designed to drive your business forward"}
          width="50%"
          align="center"
        />

        <div className="flex flex-col lg:flex-row justify-between items-center mt-0 lg:mt-12 gap-6">
          {mappedItems.map((item, index) => (
            <SmallCard
              key={index}
              title={item.title}
              description={item.description}
              icon={item.icon}
              color={item.color}
              index={index}
              onLearnMore={() => navigate(item.link)} 
            />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Button text="Explore All Service" to="/service" />
        </div>
      </Container>
    </section>
  );
};

export default Service;