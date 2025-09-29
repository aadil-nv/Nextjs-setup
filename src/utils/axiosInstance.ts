import axios, { AxiosError, AxiosInstance } from "axios";

const apiBaseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

console.log("API Base URL:", apiBaseURL);


if (!apiBaseURL) {
  throw new Error("API base URL is not defined in .env.local");
}

const axiosInstance: AxiosInstance = axios.create({
  baseURL: apiBaseURL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, 
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      console.error("API Error:", error.response.data);
    } else {
      console.error("Network Error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
