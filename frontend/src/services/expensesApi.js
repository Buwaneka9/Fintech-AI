import axios from "axios";
import { clearSession, getToken } from "../utils/auth";

const expensesApi = axios.create({
  baseURL: "http://localhost:5000/api/Expenses",
});

expensesApi.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

expensesApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearSession();
      window.location.href = "/Login";
    }
    return Promise.reject(error);
  }
);

export const listExpenses = () => expensesApi.get("/getAllExpens");
export const createExpense = (expense) => expensesApi.post("/createExpenses", expense);
export const readExpense = (id) => expensesApi.get(`/getsingleExpenses/${id}`);
export const updateExpense = (id, expense) =>
  expensesApi.put(`/expensesUpddate/${id}`, expense);
export const removeExpense = (id) => expensesApi.delete(`/deleteExpenses/${id}`);
export const getMonthlyExpenseTotals = () => expensesApi.get("/getMonthlyExe");
export const getCategoryExpenseTotals = () => expensesApi.get("/getCategoryWise");
