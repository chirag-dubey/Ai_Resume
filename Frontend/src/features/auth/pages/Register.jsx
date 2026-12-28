
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import "./Auth.css";

const Registration = () => {
    const { loading, handleRegister } = useAuth();
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
        await handleRegister({ username, email, password });
        navigate("/");
    } catch (error) {
        setError(
            error.response?.data?.message || "Registration failed. Please try again."
        );
    }
};

    if (loading) {
        return (
            <main>
                <h1>Loading ...</h1>
            </main>
        );
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Create Account</h1>

                <p className="auth-subtitle">
                    Join us and get started today.
                </p>
                  {error && <p className="auth-error">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>

                        <input
                            type="text"
                            name="username"
                            placeholder="Enter your full name"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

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
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={6}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="auth-btn"
                        disabled={loading}
                    >
                        Create Account
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Registration;
