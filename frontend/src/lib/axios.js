import axios from "axios";

// Ek hi jagah base URL set karo, phir har jagah axiosInstance.get("/auth/check") likho
export const axiosInstance = axios.create({
  baseURL: "http://localhost:5001/api",
  withCredentials: true, // har request ke saath jwt cookie bhejo
});
