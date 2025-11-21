import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080", // adjust if your backend has /api prefix
  headers: { "Content-Type": "application/json" },
});

export default API;
