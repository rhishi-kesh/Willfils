import React from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import VerticalCard from "../../../Components/Common/VerticalCard";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

const Blog = ({ blogData }) => {
  const blogs =
    blogData?.items?.map((item) => ({
      id: item.id,
      img: `${BASE_URL}${item.image}`,
      title: item.title,
      description: item.short_description,
    })) || [];

  return (
    <section className="pt-5 md:py-10">
      <Container>
        <SectionTitle
          title={blogData?.title}
          description={blogData?.subtitle}
          width="90%"
          align="center"
        />
        <div className="mt-8 flex flex-col lg:flex-row justify-between items-center gap-5">
          {blogs.map((blog) => (
            <VerticalCard
              key={blog.id}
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