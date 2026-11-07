import axios from "axios";
import { clearSession, getToken } from "../utils/auth";

const incomeApi = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/incomes`,
});

incomeApi.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

incomeApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearSession();
      window.location.href = "/Login";
    }
    return Promise.reject(error);
  }
);

export const listIncomes = () => incomeApi.get("/");
export const createIncome = (income) => incomeApi.post("/", income);
export const updateIncome = (id, income) => incomeApi.put(`/${id}`, income);
export const removeIncome = (id) => incomeApi.delete(`/${id}`);
