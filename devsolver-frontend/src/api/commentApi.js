
import api from "./axios";

// Fetch comments for a particular post
export const getComments = (postId, params = {}) =>
  api.get(`/posts/${postId}/comments`, { params });

// Create a new comment
export const createComment = (postId, content) =>
  api.post(`/posts/${postId}/comments`, { content });

// Delete a comment
export const deleteComment = (postId, commentId) =>
  api.delete(`/posts/${postId}/comments/${commentId}`);
