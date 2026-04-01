import React from "react";
import { HashLoader } from "react-spinners";
import Container from "../../Shared/Container";
import Hero from "../../Components/Common/Hero";
const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const getImageUrl = (image) => `${BASE_URL}${image}`;
import { useGetBlogPage } from "../../Hooks/api/cms_api";
import HorizontalCard from "../../Components/Common/HorizontalCard";


const Blog = () => {
  const { data, isPending } = useGetBlogPage();
  const pageData = data?.data;
  const heroData = pageData?.hero_section;
  const blogData = pageData?.blog_section;

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <HashLoader color="white" />
      </div>
    );
  }

  const blogs = blogData?.items?.map((item, index) => ({
    id: item.id,
    title: item.title,
    image: getImageUrl(item.image),
    reverse: index % 2 !== 0,
    description: [item.short_description],
  })) || [];

  return (
    <>
      <Hero
        title={heroData?.title}
        description={heroData?.description}
        backgroundImage={heroData?.background_image}
      />
      <Container>
        <div className="text-center mt-5 lg:mt-15">
          <h4 className="font-bold">{blogData?.title}</h4>
        </div>
        <div className="my-5 md:mt-10 md:my-20 flex flex-col gap-5 lg:gap-25">
          {blogs.map((blog) => (
            <HorizontalCard key={blog.id} {...blog} />
          ))}
        </div>
      </Container>
    </>
  );
};

export default Blog;