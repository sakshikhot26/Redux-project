import axiosInstance from "../../services/axiosInstance";

export const registerUserAPI = (formData) => {
  return axiosInstance.post("/user/register", formData);
};

export const loginUserAPI = (data) => {
  return axiosInstance.post("/user/login", data);
};