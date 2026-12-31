import api from "./axios";

export const getCurrentUser = () => {

    return api.get("/users/me");

};

export const updateProfile = (data) => {

    return api.put("/users/me", data);

};

export const changePassword = (data) => {

    return api.put("/users/change-password", data);

};

export const uploadProfilePicture = (formData) => {

    return api.post(
        "/users/profile-picture",
        formData
    );

};

export const getUserProfile = (username) => {

    return api.get(`/users/${username}`);

};

export const getMyPosts = (params) =>
  api.get("/users/me/posts", { params });