import axios from "axios";
import { clearSession, getToken } from "../utils/auth";

const budgetApi = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/budgets`,
});

budgetApi.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

budgetApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearSession();
      window.location.href = "/Login";
    }
    return Promise.reject(error);
  }
);

// Create a new budget
export const createBudget = async (budgetData) => {
  try {
    const response = await budgetApi.post("/", budgetData);
    return response.data;
  } catch (error) {
    console.error("Error creating budget:", error);
    throw error;
  }
};

// Get all budgets
export const getAllBudgets = async () => {
  try {
    const response = await budgetApi.get("/");
    return response.data;
  } catch (error) {
    console.error("Error fetching budgets:", error);
    throw error;
  }
};

// Get a budget by ID
export const getBudgetById = async (id) => {
  try {
    const response = await budgetApi.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching budget:", error);
    throw error;
  }
};

// Update a budget by ID
export const updateBudget = async (id, updateData) => {
  try {
    const response = await budgetApi.put(`/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error("Error updating budget:", error);
    throw error;
  }
};

// Delete a budget by ID
export const deleteBudget = async (id) => {
  try {
    const response = await budgetApi.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting budget:", error);
    throw error;
  }
};

 