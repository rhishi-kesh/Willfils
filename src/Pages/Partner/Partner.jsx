import React from "react";
import Hero from "../../Components/Common/Hero";
import Container from "../../Shared/Container";
import ServiceCard from "../../Components/Common/ServiceCard";
import SectionTitle from "../../Components/Common/SectionTitle";
import Logo1 from "../../assets/partner1.png";
import Logo2 from "../../assets/partner2.png";
import Logo3 from "../../assets/partner3.png";
import Logo4 from "../../assets/partner4.png";
import Logo5 from "../../assets/partner5.png";
import Logo6 from "../../assets/partner6.png";
import Logo7 from "../../assets/partner7.png";
import Logo8 from "../../assets/partner8.png";
import Demo from "../home/_Components/Demo";
import Logo01 from "../../assets/partner-1.png";
import Logo02 from "../../assets/partner-2.png";
import Logo03 from "../../assets/partner-3.png";
import Logo04 from "../../assets/partner-4.png";
import Logo05 from "../../assets/partner-5.png";
import Logo06 from "../../assets/partner-6.png";
import Logo07 from "../../assets/partner-7.png";
import Logo08 from "../../assets/partner-8.png";
import Slider from "../../Components/Common/Slider";

const partners = [
    {
      "title": "Splunk",
      "description": "Operational intelligence and security information management platform.",
      "image": Logo1,
      "showBenefits": true,
      "benefits": [
        "Splunk Enterprise Security (SIEM)",
        "Custom App Development",
        "User Behavior Analytics"
      ],
      "showButton": false,
      "is_visitSite": true,
      "visitSiteButtonText": "Visit Website",
      "visitSiteLink": "https://www.tdsynnex.com"
    },
    {
      "title": "Forcepoint",
      "description": "Human-centric cybersecurity solutions that adapt to risk in real-time.",
      "image": Logo2,
      "showBenefits": true,
      "benefits": [
        "Data Loss Prevention",
        "Next-Gen Firewall",
        "Cloud Access Security Broker"
      ],
      "showButton": false,
      "is_visitSite": true,
      "visitSiteButtonText": "Visit Website",
      "visitSiteLink": "https://www.tdsynnex.com"
    },
    {
      "title": "CrowdStrike",
      "description": "Cloud-delivered endpoint protection platform powered by AI and threat intelligence.",
      "image": Logo3,
      "showBenefits": true,
      "benefits": [
        "Falcon Prevent (NGAV)",
        "Falcon Insight (EDR)",
        "Falcon Spotlight"
      ],
      "showButton": false,
      "is_visitSite": true,
      "visitSiteButtonText": "Visit Website",
      "visitSiteLink": "https://www.tdsynnex.com"
    },
    {
      "title": "SentinelOne",
      "description": "Autonomous endpoint protection platform powered by machine learning.",
      "image": Logo4,
      "showBenefits": true,
      "benefits": [
        "Singularity Complete (EPP/EDR)",
        "Ranger (IoT Security)",
        "Managed Detection & Response"
      ],
      "showButton": false,
      "is_visitSite": true,
      "visitSiteButtonText": "Visit Website",
      "visitSiteLink": "https://www.tdsynnex.com"
    },
    {
      "title": "Proofpoint",
      "description": "Cybersecurity and compliance solutions focused on protecting people and data.",
      "image": Logo5,
      "showBenefits": true,
      "benefits": [
        "Email Security & Protection",
        "Advanced Threat Protection",
        "Security Awareness Training"
      ],
      "showButton": false,
      "is_visitSite": true,
      "visitSiteButtonText": "Visit Website",
      "visitSiteLink": "https://www.tdsynnex.com"
    },
    {
      "title": "Microsoft 365",
      "description": "Productivity cloud that delivers best-of-breed productivity apps with intelligent cloud services.",
      "image": Logo6,
      "showBenefits": true,
      "benefits": [
        "Microsoft Defender for Endpoint",
        "Data Loss Prevention",
        "Microsoft Sentinel (Cloud SIEM)"
      ],
      "showButton": false,
      "is_visitSite": true,
      "visitSiteButtonText": "Visit Website",
      "visitSiteLink": "https://www.tdsynnex.com"
    },
    {
      "title": "Cisco",
      "description": "Global leader in networking and security infrastructure powering enterprise connectivity and protection.",
      "image": Logo7,
      "showBenefits": true,
      "benefits": [
        "Cisco Secure Firewall",
        "Cisco Secure Endpoint",
        "Cisco Umbrella"
      ],
      "showButton": false,
      "is_visitSite": true,
      "visitSiteButtonText": "Visit Website",
      "visitSiteLink": "https://www.tdsynnex.com"
    },
    {
      "title": "Td Synnex",
      "description": "Global IT distributor and solutions aggregator delivering innovative technology, cloud services, and cybersecurity solutions.",
      "image": Logo8,
      "showBenefits": true,
      "benefits": [
        "TD SYNNEX Cloud Solutions",
        "TD SYNNEX Data Center & Infrastructure",
        "TD SYNNEX Cybersecurity Solutions"
      ],
      "showButton": false,
      "is_visitSite": true,
      "visitSiteButtonText": "Visit Website",
      "visitSiteLink": "https://www.tdsynnex.com"
    }
  ]

const logos = [
  Logo01,
  Logo02,
  Logo03,
  Logo04,
  Logo05,
  Logo06,
  Logo07,
  Logo08,
];

const Partner = () => {
  return (
    <>
      <Hero title = "Powered by the World's Best Security Platforms" description = "We integrate, deploy, and manage enterprise-grade solutions from Cisco, Splunk, M365, SentinelOne, CrowdStrike, Proofpoint, and Forcepoint—creating a unified security ecosystem with no gaps in coverage." />
      <Container>
        <div className="mx-auto w-full md:w-[70%]">
            <Slider partners={logos} blur={true} />
        </div>

        <div className="mt-10 lg:mt-25 mb-5 md:mb-10">
            <SectionTitle
                title="Our Trusted Partners"
                description="We collaborate with industry leaders to deliver comprehensive security solutions for your business."
                width="100%"
                align="center"
            />
        </div>

        <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {partners.map((item, index) => (
                <ServiceCard key={index} {...item} />
            ))}
        </div>

        <div className="w-full">
            <Demo/>
        </div>
      </Container>
    </>
  );
};

export default Partner;