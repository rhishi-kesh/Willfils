import React from "react";

import Hero from "../../Components/Common/Hero";
import SectionTitle from "../../Components/Common/SectionTitle";
import Container from "../../Shared/Container";
import ContactForm from "../../Components/Common/ContactForm";
import ServiceCard from "../../Components/Common/ServiceCard";
import Icon from "../../assets/shild.png"

const securityServices = [
  {
    "title": "Identity & Access Management",
    "description": "Comprehensive IAM solutions to ensure only authorized users access your critical systems and data.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "Multi-factor authentication (MFA) implementation",
      "Single Sign-On (SSO) integration",
      "Privileged access management (PAM)",
      "Role-based access control (RBAC)",
      "Identity lifecycle management",
      "Access certification and reviews",
      "Password policy enforcement",
      "Just-in-time access provisioning"
    ],
    "benefitText": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Network Security",
    "description": "Multi-layered network defense to protect your infrastructure from external and internal threats.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "Next-generation firewall deployment",
      "Intrusion detection and prevention (IDS/IPS)",
      "Network segmentation and micro-segmentation",
      "VPN and secure remote access",
      "DDoS protection and mitigation",
      "Network traffic analysis",
      "Zero Trust network architecture",
      "Secure WiFi and wireless protection"
    ],
    "benefitText": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Cloud Security",
    "description": "End-to-end cloud security for AWS, Azure, GCP, and hybrid cloud environments.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "Cloud security posture management (CSPM)",
      "Cloud workload protection",
      "Container and Kubernetes security",
      "Cloud access security broker (CASB)",
      "Data encryption and key management",
      "Cloud-native application protection",
      "Multi-cloud security orchestration",
      "Serverless security"
    ],
    "benefitText": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Compliance & Governance",
    "description": "Meet regulatory requirements and maintain security standards across your organization.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "SOC 2 Type II compliance support",
      "HIPAA/HITECH compliance",
      "PCI-DSS assessment and remediation",
      "GDPR data protection compliance",
      "ISO 27001 certification support",
      "NIST Cybersecurity Framework",
      "Regular compliance audits",
      "Policy development and management"
    ],
    "benefitText": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Security Awareness Training",
    "description": "Transform your employees into your first line of defense against cyber threats.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "Phishing simulation campaigns",
      "Interactive security training modules",
      "Social engineering awareness",
      "Data protection best practices",
      "Incident reporting procedures",
      "Role-specific security training",
      "Gamified learning experiences",
      "Quarterly security updates"
    ],
    "benefitText": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  }
]

const securityBenefits = [
  {
    "title": "Comprehensive Protection",
    "description": "End-to-end security coverage from identity to cloud, ensuring no gaps in your defense.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Expert Implementation",
    "description": "Certified professionals with deep expertise in deploying and managing enterprise security.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Continuous Monitoring",
    "description": "24/7 oversight of all security controls with proactive threat detection and response.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Integrated Solutions",
    "description": "Seamless integration across all security layers for unified visibility and control.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  }
]

const SecurityService = () => {
  return (
    <>
      <Hero title = "Comprehensive Security Services" description = "Protect every layer of your organization with enterprise-grade security solutions. From identity management to cloud security, we provide complete coverage." />

      <div className="shadow-lg w-full lg:w-[70%] bg-white text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg -mt-5 md:-mt-15 relative z-10">
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">100%</h3>
                <p className="text-black! font-medium">Security Coverage</p>
                <p className="text-stone-400 text-sm!">Every layer of your organization protected</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">85%</h3>
                <p className="text-black! font-medium">Faster Implementation</p>
                <p className="text-stone-400 text-sm!">Compared to building in-house capabilities</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">24/7</h3>
                <p className="text-black! font-medium">Continuous Protection</p>
                <p className="text-stone-400 text-sm!">Round-the-clock monitoring and support</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">500+</h3>
                <p className="text-black! font-medium">Organizations Protected</p>
                <p className="text-stone-400 text-sm!">Trusted by businesses worldwide</p>
            </div>
        </div>
        
        <Container>
            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="Our Security Service Portfolio"
                description="Comprehensive security monitoring and response capabilities designed to protect your organization from evolving cyber threats."
                width="50%"
                align="center"
            />
            </div>

            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {securityServices.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>

            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="Why Choose Our Security Services"
                description="Expert-led security implementation and management that protects your business 24/7"
                width="100%"
                align="center"
            />
            </div>

            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                {securityBenefits.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>

            <div className="mt-10 lg:mt-25 mb-5 lg:mb-10">
                <SectionTitle
                title="Start Your Security Assessment"
                description="Our security experts will evaluate your current posture and recommend the best solutions for your needs."
                width="100%"
                align="center"
            />
            </div>

            <div>
                <ContactForm/>
            </div>
        </Container>
    </>
  );
};

export default SecurityService;