
import { createContext, useState, useEffect } from "react";
import { getMe } from "./services/auth.api.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether the user is already authenticated
    useEffect(() => {

        const checkUser = async () => {
            try {
                const data = await getMe();

                setUser(data.user);

            } catch (error) {
                console.log("Authentication check failed:", error);
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        checkUser();

    }, []);

    return (
        <AuthContext.Provider
            value={{ user, setUser, loading, setLoading }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
