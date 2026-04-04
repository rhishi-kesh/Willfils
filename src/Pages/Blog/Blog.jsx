import React, { useState } from "react";
import { HashLoader } from "react-spinners";
import Container from "../../Shared/Container";
import Hero from "../../Components/Common/Hero";
import HorizontalCard from "../../Components/Common/HorizontalCard";
import { useGetBlogPage, useGetBlogs } from "../../Hooks/api/cms_api";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const getImageUrl = (image) => `${BASE_URL}${image}`;

const Blog = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const { data: pageContent, isPending: isPagePending } = useGetBlogPage();
  const { data: blogsData, isPending: isBlogsPending } = useGetBlogs({
    page: currentPage,
    per_page: 2
  });

  const heroData = pageContent?.data?.hero_section;
  const blogSectionData = pageContent?.data?.blog_section;

  // Paginated data shape: data.data.data[]
  const paginatedData = blogsData?.data;
  const blogs = paginatedData?.data || [];
  const lastPage = paginatedData?.last_page || 1;
  const total = paginatedData?.total || 0;
  const from = paginatedData?.from || 0;
  const to = paginatedData?.to || 0;

  if (isPagePending) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <HashLoader color="white" />
      </div>
    );
  }

  return (
    <>
      <Hero
        title={heroData?.title}
        description={heroData?.description}
        backgroundImage={heroData?.background_image}
      />
      <Container>
        <div className="text-center mt-5 lg:mt-15">
          <h4 className="font-bold">{blogSectionData?.title}</h4>
        </div>

        {isBlogsPending ? (
          <div className="flex justify-center items-center py-20">
            <HashLoader color="black" size={30} />
          </div>
        ) : (
          <>
            <div className="my-5 md:mt-10 md:my-20 flex flex-col gap-5 lg:gap-25">
              {blogs.map((item, index) => (
                <HorizontalCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  image={getImageUrl(item.image)}
                  description={item.short_description}
                  reverse={index % 2 !== 0}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-10 mb-16">
              {/* Showing x–y of z */}
              <p className="text-sm text-stone-400">
                Showing {from}–{to} of {total} articles
              </p>

              {/* Page buttons */}
              <div className="flex items-center gap-2">
                {/* Prev */}
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg border text-sm font-medium
                    disabled:opacity-40 disabled:cursor-not-allowed
                    hover:bg-gray-100 transition"
                >
                  ← Prev
                </button>

                {/* Page numbers */}
                {Array.from({ length: lastPage }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition
                      ${currentPage === page
                        ? "bg-[#0F2847] text-white"
                        : "border hover:bg-gray-100"
                      }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next */}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, lastPage))}
                  disabled={currentPage === lastPage}
                  className="px-4 py-2 rounded-lg border text-sm font-medium
                    disabled:opacity-40 disabled:cursor-not-allowed
                    hover:bg-gray-100 transition"
                >
                  Next →
                </button>
              </div>
            </div>
          </>
        )}
      </Container>
    </>
  );
};

export default Blog;