
import api from "./axios";

const register = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

const login = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

const logout = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

const getProfile = async () => {
  const response = await api.get("/auth/profile");
  return response.data;
};

const refreshToken = async () => {
  const response = await api.post("/auth/refresh");
  return response.data;
};

const authApi = {
  register,
  login,
  logout,
  getProfile,
  refreshToken
};

export default authApi;
