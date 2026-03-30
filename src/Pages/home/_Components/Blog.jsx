import React from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import Image1 from "../../../assets/blog1.jpg";
import Image2 from "../../../assets/blog2.jpg";
import Image3 from "../../../assets/blog3.jpg";
import VerticalCard from "../../../Components/Common/VerticalCard";

const blogs = [
  {
    img: Image1,
    title: "DevSecOps Best Practices for 2026",
    description: "In today's fast-paced digital environment, security can no longer be treated as an afterthought. DevSecOps integrates security"
  },
  {
    img: Image2,
    title: "Top 10 Cybersecurity Threats in 2026",
    description: "Cybersecurity threats are evolving rapidly as technology continues to advance. In 2026,  businesses face increasingly sophisticated a"
  },
  {
    img: Image3,
    title: "Wireless Technology Is Change",
    description: "State machines are a powerful tool in the software developer's toolkit, offering a structured and manageable approach to handling system"
  }
];

const Blog = () => {
  return (
    <section className="pt-5 md:py-10">
        <Container>
            <SectionTitle
                title="Blog & Articles"
                description="Stay informed about the latest cybersecurity trends, threats, and solutions from our team of security experts."
                width="90%"
                align="center"
            />
            <div className="mt-8 flex flex-col lg:flex-row justify-between items-center gap-5">
                {blogs.map((blog, index) => (
                    <VerticalCard
                    key={index}
                    title={blog.title}
                    description={blog.description}
                    image={blog.img}
                      to="/blogs"
                    />
                ))}
            </div>
        </Container>
    </section>
  );
};

export default Blog;