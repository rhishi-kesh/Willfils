import React from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import Image1 from "../../../assets/Testimonial1.jpg";
import Image2 from "../../../assets/Testimonial2.jpg";
import Image3 from "../../../assets/Testimonial3.png";
import TestimonialCard from "../../../Components/Common/TestimonialCard";

const reviews = [
  {
    img: Image1,
    review: "Global New Tech's managed SOC services have been transformative for our security posture. Their 24/7 monitoring and rapid incident response have prevented multiple potential breaches. The team's expertise is unmatched.",
    star: 5,
    name: "Sarah Johnson",
    position: "CTO, TechCorp",
    address: "Fortune 500 Technology Company"
  },
  {
    img: Image2,
    review: "The AI-powered threat detection has given us a significant edge in identifying and neutralizing threats before they impact our operations. Their compliance expertise helped us meet all regulatory requirements seamlessly.",
    star: 5,
    name: "Michael Chen",
    position: "CISO, FinanceFirst Bank",
    address: "Leading Financial Institution"
  },
  {
    img: Image3,
    review: "We've partnered with Global New Tech for over two years, and their service quality has been consistently excellent. The DevOps consulting helped us modernize our infrastructure while maintaining the highest security standards required in healthcare.",
    star: 5,
    name: "Emily Rodriguez",
    position: "VP of Operations, HealthPlus",
    address: "Healthcare Technology Provider"
  }
];

const Testimonial = () => {
  return (
    <section className="pt-5 md:py-10">
        <Container>
            <SectionTitle
                title="Trusted by Industry Leaders"
                description="Don't just take our word for it. Hear what our clients have to say about protecting their organizations with Global New Tech."
                width="40%"
                align="center"
            />
            <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-5">
              {reviews.map((item, index) => (
                <TestimonialCard key={index} {...item} />
              ))}
            </div>
        </Container>
    </section>
  );
};

export default Testimonial;