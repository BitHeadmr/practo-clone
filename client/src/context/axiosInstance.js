import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.BACKEND,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
