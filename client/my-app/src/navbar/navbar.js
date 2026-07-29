import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../service/contextProvider';
import './navbar.css';

export default function Navbar() {
    const { user, setUser } = useAppContext();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [showUserProfile, setShowUserProfile] = useState(false);
    const handleLogout = async () => {
        try {
            await fetch("http://localhost:5678/api/user/logout", {
                method: "POST",
                credentials: "include",
            });
            setUser(null); // clear user context
            navigate("/login");
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <Link to="/" className="navbar-logo" onClick={() => setDropdownOpen(false)}>AuthPortal</Link>
                </div>

                <div className="navbar-menu-container">
                    <div className="navbar-dropdown">
                        <button
                            className="dropdown-trigger"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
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
                                    <Link to="/trees" className="dropdown-link" onClick={() => setDropdownOpen(false)}>
                                        Trees
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/graphs" className="dropdown-link" onClick={() => setDropdownOpen(false)}>
                                        Graphs
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/sorting" className="dropdown-link" onClick={() => setDropdownOpen(false)}>
                                        Sorting
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/learn" className="dropdown-link" onClick={() => setDropdownOpen(false)}>
                                        Learn DSA
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </div>
                    <div className='fetures'>
                        <li>
                            <Link to="/dashboard" className="dropdown-link">
                                Dashboard
                            </Link>
                        </li>
                        {user && <>
                            <Link to="/ide" className="dropdown-link">
                                IDE
                            </Link>
                            <Link to="/chainSheet" className="dropdown-link">
                                ChainSheet
                            </Link>
                            <Link to="/todo" className="dropdown-link">
                                Revision
                            </Link>
                        </>}
                    </div>
                </div>

                <div className="navbar-actions">
                    {user ? (
                        <div className="navbar-user-profile">
                            <Link onClick={() => setShowUserProfile(!showUserProfile)} className="navbar-username">{user.name.charAt(0).toUpperCase()}</Link>
                            <div className="navbar-user-profile-dropdown">
                                {showUserProfile && (
                                    <div className="dropdown-menu user-profile-menu">
                                        <div className="user-info-section">
                                            <div className="user-name-meta">{user.name}</div>
                                            <div className="user-email-meta">{user.email}</div>
                                        </div>
                                        <div className="dropdown-divider"></div>
                                        <ul>
                                            <li>
                                                <Link to="/edit-profile" className="dropdown-link" onClick={() => setShowUserProfile(false)}>
                                                    Edit Profile
                                                </Link>
                                            </li>
                                            <li>
                                                <Link onClick={() => { handleLogout(); setShowUserProfile(false); }} className="dropdown-link dropdown-logout-link">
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
                            <Link to="/login" className="btn-nav btn-login-nav" onClick={() => setDropdownOpen(false)}>Login</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}