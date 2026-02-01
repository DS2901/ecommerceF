import axiosInstance from "../api/axiosInstance";

export const register = async (userData) => {
  const res = await axiosInstance.post("/api/auth/signup", userData);
  localStorage.setItem("token", res.data.token);
  console.log(res.data, "res.data");
  return res.data;
};

export const login = async (userData) => {
  const res = await axiosInstance.post("/api/auth/login", userData);
  localStorage.setItem("token", res.data.token);
  return res.data;
};

