import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com/",
    headers: {
        'Content-Type': 'application/json',
    },
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error:", error.response.data.status_message || error.message);
        return Promise.reject(error);
    }
);