import React, { useState, useEffect } from 'react';
import '../App.css';
import FormData from '../componenets/formData.js';
import { useAppContext } from '../service/contextProvider.js';
import { useNavigate } from "react-router-dom";


function LoginSignin() {
    const navigate = useNavigate();

    const [isLogin, setIsLogin] = useState(false);
    const { user, setUser } = useAppContext();
    const [checkingAuth, setCheckingAuth] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch("http://localhost:5678/api/user/me", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include" // Send cookies
                });
                if (response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                }
            } catch (err) {
                console.error("Auth check failed:", err);
            } finally {
                setCheckingAuth(false);
            }
        };

        fetchUser();
    }, []);

    const handleAuthSuccess = (userData) => {
        setUser(userData);
    };

    const handleLogout = async () => {
        try {
            await fetch("http://localhost:5678/api/user/logout", {
                method: "POST",
                credentials: "include"
            });
            navigate("/login");
        } catch (err) {
            console.error("Logout failed:", err);
        }
        setUser(null);
    };

    if (checkingAuth) {
        return (
            <div className="App">
                <header className="App-header">
                    <div className="status-badge" style={{ animation: 'pulse 1.5s infinite' }}>Verifying Session...</div>
                </header>
            </div>
        );
    }

    return (
        <div className="App">
            <header className="App-header">
                {user ? (
                    <div className="welcome-card">
                        <h2>Welcome back, <span className="highlight">{user.name || 'User'}</span>!</h2>
                        <p className="user-email">{user.email}</p>
                        <div className="status-badge">Authenticated</div>
                        <button onClick={handleLogout} className="btn btn-logout">
                            Sign Out
                        </button>
                    </div>
                ) : (
                    <div className="auth-card">
                        <FormData
                            login={isLogin}
                            toggleMode={() => setIsLogin(!isLogin)}
                            onSubmit={handleAuthSuccess}
                        />
                    </div>
                )}
            </header>
        </div>
    );
}

export default LoginSignin;
