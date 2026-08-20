import api from "./axios";

export const registerUser = (data) => {

    return api.post("/auth/register", data);

};

export const loginUser = (data) => {

    return api.post("/auth/login", data);

};

export const refreshToken = () => {

    return api.post("/auth/refresh-token");

};

export const logoutUser = () => {

    return api.post("/auth/logout");

};

export const forgotPassword = (email) => {

    return api.post("/auth/forgot-password", {

        email,

    });

};

export const resetPassword = (data) => {

    return api.post("/auth/reset-password", data);

};