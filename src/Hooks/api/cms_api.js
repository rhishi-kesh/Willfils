import useApi from "../useApi";
import { toast } from "react-toastify";

// Fetch Home Page
export const useGetHomePage = () => {
  return useApi({
    method: "get",
    key: ["cms", "home"],
    endpoint: "/cms/page/home",
  });
};

// Fetch Services Page
export const useGetServicesPage = () => {
  return useApi({
    method: "get",
    key: ["cms", "services"],
    endpoint: "/cms/page/services",
  });
};

// Fetch About Page
export const useGetAboutPage = () => {
  return useApi({
    method: "get",
    key: ["cms", "about"],
    endpoint: "/cms/page/about",
  });
};

// Fetch Blog Page
export const useGetBlogPage = () => {
  return useApi({
    method: "get",
    key: ["cms", "blog"],
    endpoint: "/cms/page/blog",
  });
};

// Fetch Partner Page
export const useGetPartnerPage = () => {
  return useApi({
    method: "get",
    key: ["cms", "partner"],
    endpoint: "/cms/page/partner",
  });
};

// Fetch Contact Page Details
export const useGetContactPage = () => {
  return useApi({
    method: "get",
    key: ["cms", "contact"],
    endpoint: "/cms/page/contact",
  });
};

// Submit Contact Form (Mutation)
export const useSubmitContact = () => {
  return useApi({
    method: "post",
    key: ["contact", "submit"],
    endpoint: "/contact/submit",
    onSuccess: res => {
      if (res?.success) {
        toast.success(res?.message || "Message sent successfully!");
      }
    },
    onError: err => {
      toast.error(err?.response?.data?.message || "Failed to send message.");
    },
  });
};

// Fetch Footer Section
export const useGetFooter = () => {
  return useApi({
    method: "get",
    key: ["cms", "footer"],
    endpoint: "/cms/page/home/section/footer_section",
  });
};

export const useGetCmsPage = slug => {
  return useApi({
    method: "get",
    key: ["cms", slug],
    endpoint: `/cms/page/${slug}`,
  });
};

// Usage: const { data } = useGetCmsPage("services");
// Fetch Paginated Blogs
export const useGetBlogs = (page = 1, per_page = 2) => {
  return useApi({
    method: "get",
    key: ["blogs", page, per_page],
    endpoint: `/blogs?per_page=${per_page}&page=${page}`,
  });
};

export const useGetServiceDetail = slug => {
  return useApi({
    method: "get",
    key: ["service", slug],
    endpoint: `/services/${slug}`,
  });
};