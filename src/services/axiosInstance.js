import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const isAuthPage = ["/login", "/register"].includes(
            window.location.pathname
        );

        if (status === 401 && !isAuthPage) {
            localStorage.removeItem("token");
            window.location.replace("/login");
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;