import axios from "axios";

const axiosSecure = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// ✅ Request interceptor to attach JWT token
axiosSecure.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access-token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.warn("No JWT token available, making unauthenticated request");
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ✅ Response interceptor to handle token expiration
axiosSecure.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      // Token expired or invalid
      console.warn("Token expired or invalid, redirecting to login");
      localStorage.removeItem("access-token");
      //force reload to login page
      window.location.href = "../Components/Login.jsx";
    }
    return Promise.reject(error);
  }
);

export default axiosSecure;