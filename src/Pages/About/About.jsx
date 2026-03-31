import React from "react";
import Hero from "../../Components/Common/Hero";
import ServiceCard from "../../Components/Common/ServiceCard";
import Container from "../../Shared/Container";
import Icon from "../../assets/shild.png";
import HorizontalCard from "../../Components/Common/HorizontalCard";
import Image from "../../assets/our_story.png";
import SectionTitle from "../../Components/Common/SectionTitle";
import VerticalCard from "../../Components/Common/VerticalCard";
import Team1 from "../../assets/team1.jpg";
import Team2 from "../../assets/team2.jpg";
import Team3 from "../../assets/team3.jpg";
import Team4 from "../../assets/team4.jpg";
import Logo1 from "../../assets/partner-1.png";
import Logo2 from "../../assets/partner-2.png";
import Logo3 from "../../assets/partner-3.png";
import Logo4 from "../../assets/partner-4.png";
import Logo5 from "../../assets/partner-5.png";
import Logo6 from "../../assets/partner-6.png";
import Logo7 from "../../assets/partner-7.png";
import Logo8 from "../../assets/partner-8.png";
import Slider from "../../Components/Common/Slider";

const contents = [
  {
    title: "Our Mission",
    description:
      "To empower businesses worldwide with innovative technology solutions that drive growth, efficiency, and competitive advantage. We are committed to delivering excellence through continuous innovation and exceptional service.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "Our Vision",
    description: "To be the global leader in technology innovation, recognized for transforming businesses through cutting-edge solutions and unparalleled expertise. We envision a future where technology seamlessly enhances every aspect of business operations.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
];

const coreValue = [
  {
    title: "Security First",
    description:
      "Every decision we make prioritizes the security and protection of our clients' digital assets.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "Expert Team",
    description: "Our certified professionals bring decades of combined experience in cybersecurity and risk management.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "Excellence",
    description: "We maintain the highest standards of service delivery and continuously improve our capabilities.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "Global Reach",
    description: "Serving organizations worldwide with scalable security solutions that adapt to any business size.",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
];

const teams = [
  {
    img: Team1,
    title: "John Anderson",
    description: "CEO & Founder"
  },
  {
    img: Team2,
    title: "Emma Williams",
    description: "CTO"
  },
  {
    img: Team3,
    title: "David Lee",
    description: "Head of Operations"
  },
  {
    img: Team4,
    title: "Sofia Martinez",
    description: "Head of Development"
  }
];

const partners = [
  Logo1,
  Logo2,
  Logo3,
  Logo4,
  Logo5,
  Logo6,
  Logo7,
  Logo8,
];

const About = () => {
  return (
    <>
      <Hero title = "About Global Tech" description = "Global New Tech has been at the forefront of cybersecurity innovation, providing managed SOC services, AI-powered solutions, and DevOps consulting to organizations worldwide." />
      <Container>
        <div className="block md:grid grid-cols-1 md:grid-cols-2 gap-5 mt-10 md:mt-15 mb-10">
            {contents.map((item, index) => (
                <ServiceCard key={index} {...item} />
            ))}
        </div>

        <div className="shadow-lg w-full bg-white border border-gray/10 text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg text-center">
                <div>
                    <h3 className="mb-2 md:mb-4">500+</h3>
                    <p className="text-stone-400">Client Endpoints Secured</p>
                </div>
                <div>
                    <h3 className="mb-2 md:mb-4">99.9%</h3>
                    <p className="text-stone-400">Uptime Achieve</p>
                </div>
                <div>
                    <h3 className="mb-2 md:mb-4">{"50M+"}</h3>
                    <p className="text-stone-400">Events Analysed Daily</p>
                </div>
                <div>
                    <h3 className="mb-2 md:mb-4">{"<5min"}</h3>
                    <p className="text-stone-400">Average Response Time</p>
                </div>
        </div>

        <div className="my-10 lg:my-30">
          <HorizontalCard 
                    title="Our Story"
                    description="Global New Tech is on a mission to safeguard America's vital government systems in the face of the recent cyberattack surge. A solid Organization defence starts with robust cybersecurity. Through our unparalleled innovation, Global New Tech offers centralized, expert-led services to shield critical applications, respond to threats, and make cybersecurity more cost-effective for all government agencies. We Implement innovative strategies to protect and enable core business operations by providing centralized services with highly skilled resources for cyber threat defence and response."
                    image={Image}
                    reverse={false}
                />
        </div>

        <div>
          <SectionTitle
                title="Our Core Value"
                description="The principles that guide our approach to cybersecurity and client relationships"
                width="80%"
                align="center"
            />
            
            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-5 md:mt-10 mb-10">
                {coreValue.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>
        </div>

        <div className="my-10 lg:my-30">
          <SectionTitle
                title="Meat Our Leadership Team"
                description="Meet the experts driving our success"
                width="80%"
                align="center"
            />
            <div className="mt-8 block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {teams.map((team, index) => (
                    <VerticalCard
                    key={index}
                    title={team.title}
                    description={team.description}
                    image={team.img}
                    showArrow={false}
                    />
                ))}
            </div>
        </div>
      </Container>

        <div className="my-10 lg:my-20">
          <Container>
            <SectionTitle
                  title="Our Trusted Partner Ecosystem"
                  description="We integrate and resell solutions from industry-leading cybersecurity vendors to provide you with a best-in-class, unified security posture."
                  width="80%"
                  align="center"
            />
          </Container>
          <Slider partners={partners} />
        </div>
    </>
  );
};

export default About;