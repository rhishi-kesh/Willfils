import React from "react";

import Hero from "../../Components/Common/Hero";
import SectionTitle from "../../Components/Common/SectionTitle";
import ServiceCard from "../../Components/Common/ServiceCard";
import Container from "../../Shared/Container";
import Icon from "../../assets/shild.png";
import ContactForm from "../../Components/Common/ContactForm";

const SocServices =[
  {
    "title": "24/7/365 Monitoring",
    "description": "Round-the-clock security monitoring by expert analysts across all time zones. Your infrastructure is never unattended.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Real-Time Threat Detection",
    "description": "Advanced SIEM technology combined with AI-powered analytics to detect threats the moment they emerge.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Rapid Incident Response",
    "description": "Average 5-minute response time to critical alerts. Our team acts immediately to contain and neutralize threats.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Threat Investigation & Forensics",
    "description": "Deep-dive analysis of security incidents to understand attack vectors, scope of compromise, and prevent recurrence.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Compliance Reporting",
    "description": "Comprehensive reports for SOC 2, HIPAA, PCI-DSS, GDPR, and other regulatory frameworks. Audit-ready documentation.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Threat Intelligence Integration",
    "description": "Real-time feeds from global threat intelligence sources to stay ahead of emerging attack patterns.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Vulnerability Management",
    "description": "Continuous scanning and assessment of your infrastructure to identify and prioritize security weaknesses.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Dedicated Security Analysts",
    "description": "Assigned team of certified security professionals who know your environment and business priorities.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Security Posture Dashboard",
    "description": "Real-time visibility into your security status, active threats, and key metrics through intuitive dashboards.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Log Management & SIEM",
    "description": "Centralized collection, storage, and analysis of logs from all your systems, applications, and network devices.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Custom Security Playbooks",
    "description": "Tailored response procedures specific to your infrastructure, applications, and business requirements.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  },
  {
    "title": "Monthly Executive Reports",
    "description": "Clear, business-focused reports showing security metrics, incidents handled, and recommendations for improvement.",
    "image": Icon,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "buttonText": "Learn More",
    "link": "#"
  }
]

const SocSteps = [
  {
    "step": 1,
    "title": "Onboarding & Integration",
    "description": "We integrate with your existing infrastructure, configure log sources, and establish baseline security policies.",
    "image": null,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "link": "#"
  },
  {
    "step": 2,
    "title": "Continuous Monitoring",
    "description": "Our SOC analysts monitor your environment 24/7, using advanced SIEM and threat detection technologies.",
    "image": null,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "link": "#"
  },
  {
    "step": 3,
    "title": "Threat Detection & Analysis",
    "description": "When suspicious activity is detected, our team investigates immediately to determine if it’s a real threat.",
    "image": null,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "link": "#"
  },
  {
    "step": 4,
    "title": "Incident Response & Containment",
    "description": "Confirmed threats are contained and neutralized following your custom playbooks and our proven procedures.",
    "image": null,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "link": "#"
  },
  {
    "step": 5,
    "title": "Reporting & Improvement",
    "description": "We provide detailed incident reports and work with you to continuously improve your security posture.",
    "image": null,
    "benefits": [],
    "showBenefits": false,
    "showButton": false,
    "link": "#"
  }
]

const SOCService = () => {
  return (
    <>
      <Hero title = "24/7 Managed SOC Services" description = "Enterprise-grade security operations center monitoring and incident response, tailored to your business needs. Stop threats before they cause damage." />

      <div className="shadow-lg w-full lg:w-[70%] bg-white text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg -mt-5 md:-mt-15 relative z-10">
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">90%</h3>
                <p className="text-black! font-medium">Reduction in Security Incidents</p>
                <p className="text-stone-400 text-sm!">Proactive monitoring prevents attacks before they cause damage</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">5 min</h3>
                <p className="text-black! font-medium">Average Response Time</p>
                <p className="text-stone-400 text-sm!">Faster than hiring in-house teams can achieve</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">99.9%</h3>
                <p className="text-black! font-medium">Uptime SLA</p>
                <p className="text-stone-400 text-sm!">Your security monitoring is always operational</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">70%</h3>
                <p className="text-black! font-medium">Cost Savings vs In-House</p>
                <p className="text-stone-400 text-sm!">Get expert security without the hiring and training costs</p>
            </div>
        </div>
        
        <Container>
            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="What's Included in Managed SOC"
                description="Comprehensive security monitoring and response capabilities designed to protect your organization from evolving cyber threats."
                width="50%"
                align="center"
            />
            </div>

            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SocServices.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>

            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="How Our SOC Works"
                description="A proven five-step process to protect your organization around the clock"
                width="100%"
                align="center"
            />
            </div>

            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
                {SocSteps.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>

            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="Ready to Enhance Your Security?"
                description="Get a free security assessment and discover how our managed SOC can protect your organization."
                width="50%"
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

export default SOCService;