import React from "react";

import Hero from "../../Components/Common/Hero";
import SectionTitle from "../../Components/Common/SectionTitle";
import Container from "../../Shared/Container";
import ContactForm from "../../Components/Common/ContactForm";
import ServiceCard from "../../Components/Common/ServiceCard";
import HorizontalCard from "../../Components/Common/HorizontalCard";
import Icon from "../../assets/shild.png"
import SecurityImage from "../../assets/ai_powered.png"
import SmallCard from "../../Components/Common/SmallCard";

const data = [
  {
    title: "Data Ingestion",
    description: "Aggregate logs and telemetry from all sources.",
    step: "01",
    color: "#A10B0C",
  },
  {
    title: "AI/ML Analysis",
    description: "Models analyze data for anomalies and threats.",
    step: "02",
    color: "#0F2847",
  },
  {
    title: "Threat Validation",
    description: "Contextual enrichment and false positive reduction.",
    step: "03",
    color: "#FFD00A",
  },
  {
    title: "Automated Response",
    description: "AI triggers playbooks to contain the threat.",
    step: "04",
    color: "#6DC4CC",
  },
  {
    title: "Continuous Learning",
    description: "Models retrain on new data to stay ahead.",
    step: "05",
    color: "#8AC673",
  },
];

const AIcapabilities = [
    {
      "title": "Predictive Threat Analytics",
      "description": "Our AI models analyze millions of data points to forecast potential attack vectors and identify emerging threats before they strike, moving your security posture from reactive to predictive.",
      "image": Icon,
      "showButton": false
    },
    {
      "title": "Autonomous Threat Response",
      "description": "Leverage AI to automate incident response at machine speed. Threats are neutralized in seconds, minimizing dwell time and potential damage without requiring human intervention for known patterns.",
      "image": Icon,
      "showButton": false
    },
    {
      "title": "Behavioral Analytics (UEBA)",
      "description": "We establish a baseline of normal user and entity behavior. Our AI engine instantly detects anomalies and risky deviations, uncovering insider threats and compromised accounts.",
      "image": Icon,
      "showButton": false
    },
    {
      "title": "AI-Driven Security Operations",
      "description": "Enhance your SOC with AI. We automate alert triage, correlate disparate events into single incidents, and provide analysts with rich, contextual data to accelerate investigation.",
      "image": Icon,
      "showButton": false
    }
  ];

const AIPoweredService = () => {
  return (
    <>
      <Hero title = "AI-Powered Cybersecurity: The Future of Defence" description = "Harness the power of Artificial Intelligence and Machine Learning to move beyond traditional defense and build a predictive, autonomous, and resilient security posture." />

      <div className="shadow-lg w-full lg:w-[70%] bg-white text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg -mt-5 md:-mt-15  relative z-10">
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">95%</h3>
                <p className="text-stone-400 text-sm!">Reduction in False Positives</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">40x</h3>
                <p className="text-stone-400 text-sm!">Faster Threat Detection</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">75%</h3>
                <p className="text-stone-400 text-sm!">Fewer Analyst Alerts</p>
            </div>
            <div className="text-center">
                <h3 className="mb-2 md:mb-4">100%</h3>
                <p className="text-stone-400 text-sm!">Coverage of MITRE ATTACK</p>
            </div>
        </div>
        
        <Container>
            <div className="mt-10 lg:mt-25 mb-10">
                <HorizontalCard 
                    title="From Reactive to Predictive Security"
                    description={["Traditional, signature-based security tools can't keep up with the volume and sophistication of modern cyber threats. Attackers are using automation and AI to launch novel attacks at an unprecedented scale. To win this fight, you need a smarter defence.","Our AI/ML solutions transform your security operations, enabling you to anticipate attacks, automate responses, and focus your human experts on the most critical threats. We turn your security data from a liability into your most powerful defensive asset."]}
                    image={SecurityImage}
                    reverse={false}
                    isButton={true}
                />
            </div>

            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                title="Our AI-Driven Security Process"
                description="A continuous, intelligent loop that gets smarter over time."
                width="100%"
                align="center"
            />
            </div>

            <div className="flex flex-col lg:flex-row justify-between items-center mt-12">
              {data.map((item, index) => (
                <SmallCard key={index} {...item} index={index} />
              ))}
            </div>

            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                    title="Our AI & Machine Learning Capabilities"
                    description="We deliver a suite of intelligent security services designed to protect every layer of your organization."
                    width="100%"
                    align="center"
                />
            </div>

            <div className="block md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {AIcapabilities.map((item, index) => (
                    <ServiceCard key={index} {...item} />
                ))}
            </div>

            <div className="mt-10 lg:mt-25 mb-10">
                <SectionTitle
                    title="Harness the Power of AI"
                    description="Schedule a demo to see how our AI/ML security solutions can protect your organization from the next wave of cyber threats."
                    width="60%"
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

export default AIPoweredService;