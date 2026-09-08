import React from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import TestimonialCard from "../../../Components/Common/TestimonialCard";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

const Testimonial = ({ testimonialData }) => {
  const reviews =
    testimonialData?.items?.map((item) => ({
      id: item.id,
      img: `${BASE_URL}${item.image}`,
      review: item.text,
      star: item.rating,
      name: item.name,
      position: item.position,
      address: item.bio,
    })) || [];

  return (
    <section className="pt-5 md:py-10">
      <Container>
        <SectionTitle
          title={testimonialData?.title}
          description={testimonialData?.subtitle}
          width="40%"
          align="center"
        />
        <div className="mt-8 flex flex-col lg:flex-row justify-between items-center gap-5">
          {reviews.map((item) => (
            <TestimonialCard key={item.id} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonial;