import React from "react";
import Hero from "../../Components/Common/Hero";
import Container from "../../Shared/Container";
import HorizontalCard from "../../Components/Common/HorizontalCard";
import Image from "../../assets/our_story.png";
import Image1 from "../../assets/blog1.jpg";
import Image2 from "../../assets/blog2.jpg";
import Image3 from "../../assets/blog3.jpg";

const blogs = [
  {
    title: "DevSecOps Best Practices for 2026",
    image: Image1,
    reverse: true,
    description: [
      "In today's fast-paced digital environment, security can no longer be treated as an afterthought. DevSecOps integrates security practices directly into the DevOps pipeline, ensuring that applications are built, tested, and deployed with security at every stage of the development lifecycle.",
      "This guide explores the essential DevSecOps practices that help teams identify vulnerabilities early, automate security testing, and maintain continuous monitoring throughout the deployment process. By embedding security into development workflows, organizations can reduce risks, improve compliance, and deliver reliable software faster.",
      "You’ll learn how modern development teams implement secure coding standards, use automated security tools, manage secrets safely, and integrate vulnerability scanning into CI/CD pipelines. Whether you're a developer, security professional, or product manager, adopting DevSecOps practices will help you create resilient and trustworthy applications from the ground up."
    ]
  },
  {
    title: "Top 10 Cybersecurity Threats in 2026",
    image: Image2,
    reverse: false,
    description: [
      "Cybersecurity threats are evolving rapidly as technology continues to advance. In 2026, businesses face increasingly sophisticated attacks ranging from ransomware and phishing campaigns to AI-driven cyber threats and large-scale data breaches. As organizations become more digitally connected, attackers are finding new ways to exploit vulnerabilities in networks, applications, and cloud infrastructures.",
      "Understanding these emerging threats is the first step toward building a strong defense strategy. Businesses must adopt proactive security measures such as continuous monitoring, zero-trust security models, regular vulnerability assessments, and employee cybersecurity training. Implementing strong access controls, data encryption, and advanced threat detection systems can significantly reduce the risk of cyber incidents.",
      "This article explores the most critical cybersecurity threats expected to impact organizations in 2026 and provides practical strategies to mitigate them. By staying informed and implementing modern security practices, businesses can protect sensitive data, maintain customer trust, and ensure operational continuity in an increasingly complex digital landscape."
    ]
  },
  {
    title: "Wireless Technology Is Change",
    image: Image3,
    reverse: true,
    description: [
      "State machines are a powerful tool in the software developer's toolkit, offering a structured and manageable approach to handling system behavior and complex workflows. By clearly defining states, transitions, and events, developers can design applications that are easier to understand, maintain, and debug.",
      "They are particularly useful in systems where an application must respond differently depending on its current state, such as user authentication flows, payment processing, game logic, or network protocols. Instead of relying on complicated conditional logic, state machines organize the flow of actions in a predictable and controlled manner.",
      "Using state machines also improves reliability by reducing unexpected behaviors and making edge cases easier to manage. Modern development frameworks and libraries now provide built-in support for implementing state machines, allowing developers to build scalable and maintainable systems more efficiently."
    ]
  }
];


const Blog = () => {
  return (
    <>
      <Hero title = "Blog & Articles" description = "Stay informed about the latest cybersecurity trends, threats, and solutions from our team of security experts." />
      <Container>
        <div className="text-center mt-5 lg:mt-15">
            <h4 className="font-bold">Our largest News Blog</h4>
        </div>
        <div className="my-5 md:mt-10 md:my-20 flex flex-col gap-5 lg:gap-25">
            {blogs.map((blog, index) => (
                <HorizontalCard key={index} {...blog} />
            ))}
        </div>
      </Container>
    </>
  );
};

export default Blog;