import api from "./axios";

export const getBlogs = (params) => {

    return api.get("/blogs", { params });

};

export const getBlogById = (id) => {

    return api.get(`/blogs/${id}`);

};

export const createBlog = (data) => {

    return api.post("/blogs", data);

};

export const updateBlog = (id, data) => {

    return api.put(`/blogs/${id}`, data);

};

export const deleteBlog = (id) => {

    return api.delete(`/blogs/${id}`);

};

export const getTrendingBlogs = () => {

    return api.get("/blogs/trending");

};

export const getLatestBlogs = () => {

    return api.get("/blogs/latest");

};