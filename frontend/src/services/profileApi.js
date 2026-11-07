import axios from "axios";
import { clearSession, getToken } from "../utils/auth";

const profileApi = axios.create({
  baseURL: "http://localhost:5000/api/users",
});

profileApi.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

profileApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearSession();
      window.location.href = "/Login";
    }
    return Promise.reject(error);
  }
);

export const getCurrentUser = () => profileApi.get("/me").then((response) => response.data.user);
export const saveProfileImage = (profileImage) =>
  profileApi.patch("/me/profile-image", { profileImage }).then((response) => response.data.user);
