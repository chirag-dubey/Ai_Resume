import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
});

export async function register({ username, email, password }) {
    try {
        const response = await api.post("/auth/register", {
            username,
            email,
            password
        });

        return response.data;
    } catch (error) {
        console.log("Register API Error:", error);
        throw error;
    }
}

export async function login({ email, password }) {
    try {
        const response = await api.post("/auth/login", {
            email,
            password
        });

        return response.data;
    } catch (error) {
        console.log("Login API Error:", error);
        throw error;
    }
}

export async function logout() {
    try {
        const response = await api.post("/auth/logout");
        return response.data;
    } catch (error) {
        console.log("Logout API Error:", error);
        throw error;
    }
}

export async function getMe() {
    try {
        const response = await api.get("/auth/me");
        return response.data;
    } catch (error) {
        console.log("GetMe API Error:", error);
        throw error;
    }
}