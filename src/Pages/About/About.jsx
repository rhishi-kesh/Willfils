import React, { useState } from "react";
import Container from "../../Shared/Container";
import { useGetBlogs } from "../../Hooks/api/cms_api";

const Blogs = () => {
  const [page, setPage] = useState(1);
  const per_page = 2;

  const { data, isPending } = useGetBlogs(page, per_page);

  const blogs = data?.data?.data || [];
  const pagination = data?.data;

  if (isPending) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <Container>
      {/* Blog List */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        {blogs.map((blog) => (
          <div key={blog.id} className="border p-5 rounded-lg shadow">
            <img
              src={`${import.meta.env.VITE_IMAGE_BASE_URL}${blog.image}`}
              alt={blog.title}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="mt-3 font-semibold text-lg">{blog.title}</h3>
            <p className="text-sm text-gray-500 mt-2">
              {blog.long}
            </p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-3 mt-10">

        {/* Prev */}
        <button
          disabled={!pagination?.prev_page_url}
          onClick={() => setPage((prev) => prev - 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        {/* Page Numbers */}
        {pagination?.links?.map((link, index) => {
          if (link.label.includes("Previous") || link.label.includes("Next")) return null;

          return (
            <button
              key={index}
              onClick={() => setPage(Number(link.label))}
              className={`px-4 py-2 border rounded ${link.active ? "bg-black text-white" : ""
                }`}
            >
              {link.label}
            </button>
          );
        })}

        {/* Next */}
        <button
          disabled={!pagination?.next_page_url}
          onClick={() => setPage((prev) => prev + 1)}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>

      </div>
    </Container>
  );
};

export default Blogs;