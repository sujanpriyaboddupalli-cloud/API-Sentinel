import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",

});


export const getDashboardStats = async () => {
  const response = await API.get("/dashboard/stats");
  return response.data;
};


export const getApis = async () => {
  const response = await API.get("/api");
  return response.data;
};


export const createApi = async (apiData) => {
  const response = await API.post("/api", apiData);
  return response.data;
};


export const deleteApi = async (id) => {
  const response = await API.delete(`/api/${id}`);
  return response.data;
};


export const checkApi = async (id) => {
  const response = await API.get(`/api/check/${id}`);
  return response.data;
};