import React from "react";

import Hero from "../../Components/Common/Hero";
import SectionTitle from "../../Components/Common/SectionTitle";
import Container from "../../Shared/Container";
import ContactForm from "../../Components/Common/ContactForm";
import ServiceCard from "../../Components/Common/ServiceCard";
import Icon from "../../assets/shild.png"
import TechnologySlider from "../../Components/Common/TechnologySlider";
import Technology1 from "../../assets/technology-1.png";
import Technology2 from "../../assets/technology-2.png";
import Technology3 from "../../assets/technology-3.png";
import Technology4 from "../../assets/technology-4.png";
import Technology5 from "../../assets/technology-5.png";
import Technology6 from "../../assets/technology-6.png";
import Technology7 from "../../assets/technology-7.png";
import Technology8 from "../../assets/technology-8.png";

const devOpsServices = [
  {
    "title": "CI/CD Pipeline Implementation",
    "description": "Automate your software delivery pipeline from code commit to production deployment with security built-in at every stage.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "Deploy 10x faster with confidence",
      "Reduce deployment errors by 90%",
      "Catch security issues before production",
      "Enable continuous delivery"
    ],
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Container & Kubernetes Security",
    "description": "Secure your containerized applications with industry best practices for Docker, Kubernetes, and cloud-native deployments.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "Prevent container breakout attacks",
      "Enforce least privilege access",
      "Real-time threat detection",
      "Compliance-ready containers"
    ],
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Infrastructure as Code (IaC)",
    "description": "Manage and provision infrastructure through code with version control, automated testing, and security scanning.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "Infrastructure consistency guaranteed",
      "Reduce manual errors to zero",
      "Version control for infrastructure",
      "Audit trail for all changes"
    ],
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "DevSecOps Integration",
    "description": "Embed security into your DevOps workflows with automated security testing, compliance, and vulnerability management.",
    "image": Icon,
    "showBenefits": true,
    "benefits": [
      "Find vulnerabilities 80% earlier",
      "Reduce security debt",
      "Meet compliance requirements",
      "Security without slowing down"
    ],
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  }
];

const devOpsProcess = [
    {
      "title": "Assessment & Planning",
      "description": "We evaluate your current infrastructure, development processes, and security posture to create a tailored DevOps roadmap.",
      "image": Icon,
      "showButton": false
    },
    {
      "title": "Pipeline Design",
      "description": "Design and architect secure CI/CD pipelines with automated testing, security scanning, and deployment strategies.",
      "image": Icon,
      "showButton": false
    },
    {
      "title": "Implementation",
      "description": "Build and deploy your DevOps infrastructure with IaC, containerization, and orchestration tools.",
      "image": Icon,
      "showButton": false
    },
    {
      "title": "Security Integration",
      "description": "Embed security controls, scanning, and compliance checks throughout your development lifecycle.",
      "image": Icon,
      "showButton": false
    },
    {
      "title": "Training & Optimization",
      "description": "Train your team and continuously optimize pipelines for speed, security, and reliability.",
      "image": Icon,
      "showButton": false
    }
  ];

const technology = [
    {
        "title": "Docker",
        "image": Technology1
    },
    {
        "title": "Jenkins",
        "image": Technology2
    },
    {
        "title": "Elasticsearch",
        "image": Technology3
    },
    {
        "title": "GitHub Actions",
        "image": Technology4
    },
    {
        "title": "GitLab",
        "image": Technology5
    },
    {
        "title": "AWS",
        "image": Technology6
    },
    {
        "title": "Azure",
        "image": Technology7
    },
    {
        "title": "Kafka",
        "image": Technology8
    }
];

const DevOpsConsultingService = () => {
  return (
    <>
      <Hero title = "DevOps Consulting With Security Built-In" description = "Transform your software delivery with secure, automated CI/CD pipelines, cloud-native infrastructure, and DevSecOps best practices. Deploy 10x faster with confidence." />

      <div className="shadow-lg w-full lg:w-[70%] bg-white text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg -mt-5 md:-mt-15 relative z-10">
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">10x</h3>
                <p className="text-black! font-medium">Security Coverage</p>
                <p className="text-stone-400 text-sm!">Automate your pipeline and deploy in minutes, not days</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">90%</h3>
                <p className="text-black! font-medium">Fewer Errors</p>
                <p className="text-stone-400 text-sm!">Eliminate manual deployment mistakes</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">80%</h3>
                <p className="text-black! font-medium">Earlier Security Detection</p>
                <p className="text-stone-400 text-sm!">Find and fix vulnerabilities before production</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">100%</h3>
                <p className="text-black! font-medium">Infrastructure as Code</p>
                <p className="text-stone-400 text-sm!">Version-controlled, auditable infrastructure</p>
            </div>
        </div>
        
        <Container>
            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="Our DevOps Service Offerings"
                description="End-to-end DevOps solutions that accelerate delivery while maintaining security and compliance"
                width="100%"
                align="center"
            />
            </div>

            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {devOpsServices.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>

            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="Our DevOps Implementation Process"
                description="A proven methodology to transform your development and operations"
                width="100%"
                align="center"
            />
            </div>

            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {devOpsProcess.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>

            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="Technologies We Specialize In"
                description="Industry-leading tools and platforms for modern DevOps"
                width="100%"
                align="center"
            />
            </div>
        </Container>

        
        <TechnologySlider technology={technology} />

        <Container>
            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="Schedule Your DevOps Consultation"
                description="Our DevOps experts will evaluate your current processes and design a tailored solution for your organization."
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

export default DevOpsConsultingService;