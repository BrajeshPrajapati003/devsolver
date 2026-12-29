import api from "./axios";

// Add or remove a bookmark
export const toggleBookmark = (postId) =>
  api.post(`/posts/${postId}/bookmark`);

// Fetch the logged-in user's bookmarks
export const getMyBookmarks = (params = {}) =>
  api.get("/users/me/bookmarks", { params });