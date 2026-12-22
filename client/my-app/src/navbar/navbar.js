import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../service/contextProvider';
import { useAuth } from '../context/AuthContext';
import { api, clearAuthToken } from '../service/workspace';
import './navbar.css';

export default function Navbar() {
    const { user, setUser } = useAppContext();
    const { setUser: setAuthUser } = useAuth();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [showUserProfile, setShowUserProfile] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const closeAllMenus = () => {
        setDropdownOpen(false);
        setShowUserProfile(false);
        setMobileMenuOpen(false);
    };

    const handleLogout = async () => {
        try {
            await api.post("/api/user/logout");
        } catch (e) {
            console.error(e);
        } finally {
            clearAuthToken();
            setUser(null); // clear user context
            setAuthUser(null);
            closeAllMenus();
            navigate("/login");
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <Link to="/" className="navbar-logo" onClick={closeAllMenus}>DSA-VISUALIZER</Link>
                </div>

                <div className={`navbar-menu-container ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                    <div className="navbar-dropdown">
                        <button
                            className="dropdown-trigger"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            aria-expanded={dropdownOpen}
                        >
                            Visualizers
                            <svg
                                className={`chevron-icon ${dropdownOpen ? 'rotated' : ''}`}
                                viewBox="0 0 24 24"
                                width="14"
                                height="14"
                            >
                                <polyline points="6 9 12 15 18 9" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>

                        {dropdownOpen && (
                            <ul className="dropdown-menu">
                                <li>
                                    <Link to="/trees" className="dropdown-link" onClick={closeAllMenus}>
                                        Trees
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/graphs" className="dropdown-link" onClick={closeAllMenus}>
                                        Graphs
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/sorting" className="dropdown-link" onClick={closeAllMenus}>
                                        Sorting
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/learn" className="dropdown-link" onClick={closeAllMenus}>
                                        Learn DSA
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </div>
                    <div className='fetures'>
                        <li>
                            <Link to="/dashboard" className="dropdown-link" onClick={closeAllMenus}>
                                Dashboard
                            </Link>
                        </li>
                        {user && <>
                            <Link to="/ide" className="dropdown-link" onClick={closeAllMenus}>
                                IDE
                            </Link>
                            <Link to="/chainSheet" className="dropdown-link" onClick={closeAllMenus}>
                                ChainSheet
                            </Link>
                        </>}
                    </div>
                </div>

                <div className="navbar-actions">
                    {user ? (
                        <div className="navbar-user-profile">
                            <Link onClick={() => { setShowUserProfile(!showUserProfile); setMobileMenuOpen(false); }} className="navbar-username">{(user.name || user.email || "U").charAt(0).toUpperCase()}</Link>
                            <div className="navbar-user-profile-dropdown">
                                {showUserProfile && (
                                    <div className="dropdown-menu user-profile-menu">
                                        <div className="user-info-section">
                                            <div className="user-name-meta">{user.name || "User"}</div>
                                            <div className="user-email-meta">{user.email}</div>
                                        </div>
                                        <div className="dropdown-divider"></div>
                                        <ul>
                                            <li>
                                                <Link to="/edit-profile" className="dropdown-link" onClick={closeAllMenus}>
                                                    Edit Profile
                                                </Link>
                                            </li>
                                            <li>
                                                <Link onClick={handleLogout} className="dropdown-link dropdown-logout-link">
                                                    Logout
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="navbar-auth-buttons">
                            <Link to="/login" className="btn-nav btn-login-nav" onClick={closeAllMenus}>Login</Link>
                        </div>
                    )}

                    <button
                        type="button"
                        className="mobile-menu-toggle"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                        onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setShowUserProfile(false); }}
                    >
                        {mobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>
            </div>
        </nav>
    );
}
