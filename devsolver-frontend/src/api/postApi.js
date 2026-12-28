
import api from "./axios";

export const getPostById = (id) => api.get(`/posts/${id}`);

export const createPost = (data) => api.post("/posts", data);

export const getAllPosts = (params) => api.get("/posts", { params });
