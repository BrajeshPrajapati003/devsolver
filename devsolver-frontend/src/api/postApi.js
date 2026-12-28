
import api from "./axios";

export const getPostById = (id) => api.get(`/posts/${id}`);

export const createPost = (data) => api.post("/posts", data);

export const getAllPosts = (params) => api.get("/posts", { params });


export const voteOnPost = (postId, type) =>
  api.post(`/posts/${postId}/vote`, null, {
    params: { type },
  });

export const getMyVote = (postId) =>
  api.get(`/posts/${postId}/vote`);
