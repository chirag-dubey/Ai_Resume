
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./Auth.css";

const Login = () => {
    const navigate = useNavigate();

    const { loading, handleLogin } = useAuth();

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
        await handleLogin({ email, password });
        navigate("/");
    } catch (error) {
        if (error.response?.status === 401) {
            setError("Invalid email or password.");
        } else {
            setError("Unable to connect to the server. Please try again.");
        }
    }
};

    if (loading) {
        return (
            <main>
                <h1>Loading...</h1>
            </main>
        );
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Welcome Back</h1>

                <p className="auth-subtitle">
                    Login to continue your journey.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                   {error && (
    <p className="auth-error">
        {error}
    </p>
)}
                    <button
                        type="submit"
                        className="auth-btn"
                        disabled={loading}
                    >
                        Login
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
