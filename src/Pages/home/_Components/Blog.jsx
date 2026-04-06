import React, { useState } from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import VerticalCard from "../../../Components/Common/VerticalCard";
import { useGetBlogPage, useGetBlogs } from "../../../Hooks/api/cms_api";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;
const PER_PAGE = 3;

const BlogPage = () => {
  const [currentPage, setCurrentPage] = useState(1);

  // CMS page data — hero section only
  const { data: pageData, isLoading: pageLoading } = useGetBlogPage();

  // Paginated blogs — blog listing
  const { data: blogsData, isLoading: blogsLoading } = useGetBlogs(currentPage, PER_PAGE);

  const hero = pageData?.data?.hero_section;
  const paginatedBlogs = blogsData?.data;
  const blogs = paginatedBlogs?.data || [];
  const lastPage = paginatedBlogs?.last_page || 1;
  const total = paginatedBlogs?.total || 0;
  console.log(blogs,"tytry");
  

  const mappedBlogs = blogs.map((item) => ({
    
    id: item.id,
    img: `${BASE_URL}${item.image}`,
    title: item.title,
    description: item.long_description,
  }));

  const handlePageChange = (page) => {
    if (page >= 1 && page <= lastPage) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ── Hero Section (CMS page data only) ── */}
      {!pageLoading && hero && (
        <section
          className="relative flex items-center justify-center min-h-[320px] md:min-h-[420px] bg-cover bg-center"
          style={{ backgroundImage: `url(${BASE_URL}${hero.background_image})` }}
        >
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 text-center px-4">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {hero.title}
            </h1>
            <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto">
              {hero.description}
            </p>
          </div>
        </section>
      )}

      {/* ── Blog Listing (paginated blogs API) ── */}
      <section className="pt-5 md:py-10">
        <Container>
          <SectionTitle
            title="Our Latest Blogs"
            width="90%"
            align="center"
          />

          {/* Blog Grid */}
          {blogsLoading ? (
            <div className="mt-8 flex flex-col lg:flex-row justify-between items-center gap-5">
              {Array.from({ length: PER_PAGE }).map((_, i) => (
                <div
                  key={i}
                  className="w-full lg:w-1/3 h-72 bg-gray-200 animate-pulse rounded-xl"
                />
              ))}
            </div>
          ) : mappedBlogs.length > 0 ? (
            <div className="mt-8 flex flex-col lg:flex-row justify-between items-center gap-5">
              {mappedBlogs.map((blog) => (
                <VerticalCard
                  key={blog.id}
                  title={blog.title}
                  description={blog.description}
                  image={blog.img}
                  to={`/blogs/${blog.id}`}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 mt-10">No blogs found.</p>
          )}

          {/* ── Pagination ── */}
          {!blogsLoading && lastPage > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2 flex-wrap">
              {/* Prev */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium
                           disabled:opacity-40 disabled:cursor-not-allowed
                           hover:bg-gray-100 transition-colors"
              >
                ← Prev
              </button>

              {/* Page Numbers */}
              {Array.from({ length: lastPage }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors
                    ${currentPage === page
                      ? "bg-primary text-white border-primary"
                      : "border-gray-300 hover:bg-gray-100"
                    }`}
                >
                  {page}
                </button>
              ))}

              {/* Next */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === lastPage}
                className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-medium
                           disabled:opacity-40 disabled:cursor-not-allowed
                           hover:bg-gray-100 transition-colors"
              >
                Next →
              </button>
            </div>
          )}

          {/* Total count */}
          {!blogsLoading && total > 0 && (
            <p className="text-center text-sm text-gray-400 mt-4">
              Showing page {currentPage} of {lastPage} · {total} articles total
            </p>
          )}
        </Container>
      </section>
    </>
  );
};

export default BlogPage;