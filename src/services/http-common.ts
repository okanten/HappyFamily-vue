import axios, { AxiosInstance } from 'axios';

const apiClient: AxiosInstance = axios.create({
    baseURL: "https://api.lykkeligfamilie.net",
    headers: {
        "Content-type": "application/json"
    }
})

export default apiClient;
