import axios from "axios";
import { useAuthStore } from "../store/auth.store";

const BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json"
    }
})

const refreshClient = axios.create({
    baseURL: BASE_URL,
    withCredentials: true
})

api.interceptors.request.use(
    (config)=> {
    const accessToken = useAuthStore.getState().accessToken
    if(accessToken){
        config.headers.Authorization = `Bearer ${accessToken}`
    }
    return config
},
(error)=> Promise.reject(error)
)

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });

    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        const isTokenExpired =
            error.response?.status === 401 &&
            error.response?.data?.code === "ACCESS_TOKEN_EXPIRED";

        if (!isTokenExpired || originalRequest._retry) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        // Agar refresh already chal raha hai
        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                failedQueue.push({
                    resolve,
                    reject
                });
            }).then((token) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;

                return api(originalRequest);
            });
        }

        isRefreshing = true;

        try {
            // Refresh API call
            const { data } = await refreshClient.post(
                "/auth/refresh-token"
            );

            const newAccessToken = data.accessToken;

            // Zustand update
            useAuthStore.getState().setAccessToken(
                newAccessToken
            );

            // Waiting requests ko new token dena
            processQueue(null, newAccessToken);

            // Original request retry
            originalRequest.headers.Authorization =
                `Bearer ${newAccessToken}`;

            return api(originalRequest);

        } catch (refreshError) {

            processQueue(refreshError, null);

            // Refresh fail hone par logout
            useAuthStore.getState().logout();

            return Promise.reject(refreshError);

        } finally {
            isRefreshing = false;
        }
    }
);



export default api

