
import { useContext } from "react";
import AuthContext from "../auth.context.jsx";
import {
    login,
    register,
    getMe,
    logout
} from "../services/auth.api.js";

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    const { user, setUser, loading, setLoading } = context;

   const handleRegister = async ({ username, password, email }) => {
    try {
        setLoading(true);

        const data = await register({ username, password, email });

        setUser(data.user);
        return data;

    } catch (error) {
        throw error;
    } finally {
        setLoading(false);
    }
};

    const handleLogin = async ({ password, email }) => {
        try {
            setLoading(true);

            const data = await login({ password, email });

            setUser(data.user);

            return data;
        } catch (error) {
            console.log("Login Error:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const handleGetMe = async () => {
        try {
            setLoading(true);

            const data = await getMe();

            setUser(data.user);

            return data.user;
        } catch (error) {
            console.log("GetMe Error:", error);

            setUser(null);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const handleLogOut = async () => {
        try {
            setLoading(true);

            const data = await logout();

            setUser(null);

            return data;
        } catch (error) {
            console.log("Logout Error:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        handleRegister,
        handleLogin,
        handleLogOut,
        handleGetMe
    };
};
