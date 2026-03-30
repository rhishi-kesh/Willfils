import React from "react";
import { Link } from "react-router-dom";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import ServiceCard from "../../../Components/Common/ServiceCard";
import Icon from "../../../assets/shild.png"

const services = [
  {
    title: "24/7 Protection",
    description: "Round-the-clock monitoring and incident response from our expert security operations center",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "AI-Powered Defense",
    description: "Advanced machine learning algorithms detect and respond to threats before they cause damage",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "Expert Team",
    description: "Certified security professionals with decades of combined experience protecting businesses",
    image: Icon,
    showBenefits: false,
    showButton: false,
  },
  {
    title: "Identity & Access Management",
    description: "Comprehensive IAM solutions to ensure only authorized users access your critical systems and data.",
    image: Icon,
    benefits: [
        "Multi-factor authentication (MFA)implementation",
        "Single Sign-On (SSO) integration",
        "Privileged access management (PAM)",
        "Role-based access control (RBAC)",
        "Identity lifecycle management",
        "Access certification and reviews",
        "Password policy enforcement",
        "Just-in-time access provisioning",
    ],
    showBenefits: true,
    showButton: false,
  },
  {
    title: "Network Security",
    description: "Multi-layered network defense to protect your infrastructure from external and internal threats.",
    image: Icon,
    benefits: [
        "Next-generation firewall deployment",
        "Intrusion detection and prevention (IDS/IPS)",
        "Network segmentation and micro-segmentation",
        "VPN and secure remote access",
        "DDoS protection and mitigation",
        "Network traffic analysis",
        "Zero Trust network architecture",
        "Secure WiFi and wireless protection",
    ],
    showBenefits: true,
    showButton: false,
  },
  {
    title: "Cloud Security",
    description: "End-to-end cloud security for AWS, Azure, GCP, and hybrid cloud environments.",
    image: Icon,
    benefits: [
        "Cloud security posture management (CSPM)",
        "Cloud workload protection",
        "Container and Kubernetes security",
        "Cloud access security broker (CASB)",
        "Data encryption and key management",
        "Cloud-native application protection",
        "Multi-cloud security orchestration",
        "Serverless security",
    ],
    showBenefits: true,
    showButton: false,
  },
  {
    title: "Compliance & Governance",
    description: "Meet regulatory requirements and maintain security standards across your organization.",
    image: Icon,
    benefits: [
        "SOC 2 Type II compliance support",
        "HIPAA/HITECH compliance",
        "PCI-DSS assessment and remediation",
        "GDPR data protection compliance",
        "ISO 27001 certification support",
        "NIST Cybersecurity Framework",
        "Regular compliance audits",
        "Policy development and management",
    ],
    showBenefits: true,
    showButton: false,
  },
  {
    title: "Security Awareness Training",
    description: "Transform your employees into your first line of defense against cyber threats.",
    image: Icon,
    benefits: [
        "Phishing simulation campaigns",
        "Interactive security training modules",
        "Social engineering awareness",
        "Data protection best practices",
        "Incident reporting procedures",
        "Role-specific security training",
        "Gamified learning experiences",
        "Quarterly security updates",
    ],
    showBenefits: true,
    showButton: false,
  },
];

const SecurityService = () => {
  return (
    <section className="py-5 lg:py-14">
        <Container>
            <SectionTitle
                title="Comprehensive Security Services"
                description="Every layer of your organization protected with enterprise-grade security controls and expert implementation."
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

export default SecurityService;