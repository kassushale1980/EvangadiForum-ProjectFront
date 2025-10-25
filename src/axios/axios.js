import axios from "axios";

// Set backend URL explicitly (local + deployed)
const LOCAL_BACKEND = "http://localhost:5500";
const RENDER_BACKEND = "https://evangadi-forum-projectback.onrender.com";

// Dynamically choose backend URL
const instance = axios.create({
  baseURL: process.env.NODE_ENV === "production" ? RENDER_BACKEND : LOCAL_BACKEND,
  // In production (deployed frontend) use Render URL, otherwise use local
});

// Automatically attach JWT token to all requests
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth-token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default instance;
