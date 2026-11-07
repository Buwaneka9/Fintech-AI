import axios from "axios";
import { getToken, clearSession } from "../utils/auth";

// A separate axios instance so the login token is only ever sent to our own admin API.
const adminApi = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/admin`,
});

adminApi.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Expired or invalid session: clear it and go back to the login page.
adminApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearSession();
      window.location.href = "/Login";
    }
    return Promise.reject(error);
  }
);

export const fetchStats = () => adminApi.get("/dashboard").then((r) => r.data);
export const fetchReports = () => adminApi.get("/reports").then((r) => r.data);

export const fetchUsers = (params) => adminApi.get("/users", { params }).then((r) => r.data);
export const fetchInvitations = () => adminApi.get("/invitations").then((r) => r.data);
export const generateInvitation = () => adminApi.post("/generate-invitation").then((r) => r.data);
export const revokeInvitation = (id) => adminApi.delete(`/invitations/${id}`).then((r) => r.data);

export const setUserRole = (id, role) =>
  adminApi.patch(`/users/${id}/role`, { role }).then((r) => r.data);

export const setUserActive = (id, isActive) =>
  adminApi.patch(`/users/${id}/status`, { isActive }).then((r) => r.data);

export const removeUser = (id) => adminApi.delete(`/users/${id}`).then((r) => r.data);

export const errorMessage = (error, fallback = "Something went wrong") =>
  error.response?.data?.message || fallback;
