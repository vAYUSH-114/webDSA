import React, { useEffect, useState } from 'react';
import '../App.css';
import Login from '../componenets/login.js';
import Register from '../componenets/register.js';
import { useAppContext } from '../service/contextProvider.js';
import { useAuth } from '../context/AuthContext.js';
import { useNavigate, useLocation } from "react-router-dom";

function LoginSignin() {
    const navigate = useNavigate();
    const location = useLocation();

    const isLogin = location.pathname !== '/register';
    const { setUser } = useAppContext();
    const { setUser: setAuthUser } = useAuth();
    const [checkingAuth, setCheckingAuth] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch("http://localhost:5678/api/user/me", {
                    method: "GET",
                    headers: { "Content-Type": "application/json" },
                    credentials: "include"
                });
                if (response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                    setAuthUser(data.user);
                    navigate("/dashboard");
                }
            } catch (err) {
                console.error("Auth check failed:", err);
            } finally {
                setCheckingAuth(false);
            }
        };

        fetchUser();
    }, [navigate, setUser, setAuthUser]);

    const handleAuthSuccess = (userData) => {
        setUser(userData);
        setAuthUser(userData);
    };

    if (checkingAuth) {
        return (
            <div className="App">
                <header className="App-header">
                    <div className="status-badge" style={{ animation: 'pulse 1.5s infinite' }}>
                        Verifying Session...
                    </div>
                </header>
            </div>
        );
    }

    return (
        <div className="App">
            <header className="App-header">
                <div className="auth-card">
                    {isLogin ? (
                        <Login
                            toggleMode={() => navigate("/register")}
                            onSubmit={handleAuthSuccess}
                        />
                    ) : (
                        <Register
                            toggleMode={() => navigate("/login")}
                            onSubmit={handleAuthSuccess}
                        />
                    )}
                </div>
            </header>
        </div>
    );
}

export default LoginSignin;
