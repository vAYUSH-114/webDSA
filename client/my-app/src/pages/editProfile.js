import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, editProfile } from "../service/workspace";
import { useAppContext } from "../service/contextProvider";
import { useAuth } from "../context/AuthContext";
import "./editProfile.css";

export default function EditProfile() {
    const navigate = useNavigate();
    const { setUser: setAppUser } = useAppContext();
    const { setUser: setAuthUser } = useAuth();

    const [activeTab, setActiveTab] = useState("profile");
    const [loadingUser, setLoadingUser] = useState(true);
    const [profileUser, setProfileUser] = useState(null);

    // Profile Information fields (matching server/src/schema/schema.js)
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    // Security & Password fields
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        let isMounted = true;
        async function loadFullProfile() {
            try {
                const { data } = await api.get("/api/user/me");
                if (isMounted && data?.user) {
                    setProfileUser(data.user);
                    setName(data.user.name || "");
                    setEmail(data.user.email || "");
                    setAppUser(data.user);
                    setAuthUser(data.user);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.error ||
                        "Could not load your profile details."
                    );
                }
            } finally {
                if (isMounted) setLoadingUser(false);
            }
        }
        loadFullProfile();
        return () => {
            isMounted = false;
        };
    }, [setAppUser, setAuthUser]);

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        setError("");
        setSuccess("");
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!name.trim()) {
            setError("Full Name cannot be empty.");
            return;
        }

        setSaving(true);
        try {
            const updatedUser = await editProfile({
                name: name.trim(),
            });
            setProfileUser(updatedUser);
            setName(updatedUser.name || "");
            setEmail(updatedUser.email || "");
            setAppUser(updatedUser);
            setAuthUser(updatedUser);
            setSuccess("Profile updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                err.message ||
                "Failed to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!currentPassword) {
            setError("Please enter your current password.");
            return;
        }
        if (newPassword.length < 6) {
            setError("New password must be at least 6 characters.");
            return;
        }
        if (newPassword !== confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        setSaving(true);
        try {
            const updatedUser = await editProfile({
                currentPassword,
                newPassword,
            });
            setProfileUser(updatedUser);
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setSuccess("Password updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                err.message ||
                "Failed to update password."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setError("");
        setSuccess("");
        if (activeTab === "profile" && profileUser) {
            setName(profileUser.name || "");
            setEmail(profileUser.email || "");
        } else {
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        }
        navigate("/dashboard");
    };

    const initial = (profileUser?.name || profileUser?.email || "U")
        .charAt(0)
        .toUpperCase();

    const memberSince = profileUser?.createdAt
        ? new Date(profileUser.createdAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
          })
        : "—";

    if (loadingUser) {
        return (
            <div className="edit-profile-page">
                <div className="edit-profile-loader">
                    <div className="edit-profile-spinner" />
                    <span>Loading profile...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="edit-profile-page">
            <div className="edit-profile-container">
                <div className="edit-profile-breadcrumb">
                    <Link to="/dashboard">Dashboard</Link>
                    <span>/</span>
                    <span className="current">Edit Profile</span>
                </div>
                <h1 className="edit-profile-heading">Edit Profile</h1>

                <div className="edit-profile-layout">
                    {/* Left Summary & Navigation Card */}
                    <aside className="profile-sidebar-card">
                        <div className="profile-avatar-block">
                            <div className="profile-avatar-circle">{initial}</div>
                            <h2 className="profile-display-name">
                                {profileUser?.name || "User"}
                            </h2>
                            <p className="profile-display-email">
                                {profileUser?.email || ""}
                            </p>
                        </div>

                        <div className="profile-divider" />

                        <nav className="profile-tabs" aria-label="Profile sections">
                            <button
                                type="button"
                                className={`profile-tab-btn ${activeTab === "profile" ? "active" : ""}`}
                                onClick={() => handleTabChange("profile")}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                                Profile Information
                            </button>
                            <button
                                type="button"
                                className={`profile-tab-btn ${activeTab === "security" ? "active" : ""}`}
                                onClick={() => handleTabChange("security")}
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                Security &amp; Password
                            </button>
                        </nav>

                        <div className="profile-meta-box">
                            <div className="profile-meta-row">
                                <span>Member since</span>
                                <strong>{memberSince}</strong>
                            </div>
                        </div>
                    </aside>

                    {/* Right Form Card */}
                    <section className="profile-form-card">
                        {error && <div className="profile-alert error">{error}</div>}
                        {success && <div className="profile-alert success">{success}</div>}

                        {activeTab === "profile" ? (
                            <form onSubmit={handleProfileSubmit} className="profile-form">
                                <h2 className="profile-section-title">Personal Details</h2>

                                <div className="profile-fields-grid">
                                    <div className="profile-field">
                                        <label htmlFor="profile-name">Full Name</label>
                                        <input
                                            id="profile-name"
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter your full name"
                                            maxLength={100}
                                            required
                                        />
                                    </div>

                                    <div className="profile-field">
                                        <label htmlFor="profile-email">Email Address</label>
                                        <input
                                            id="profile-email"
                                            type="email"
                                            value={email}
                                            readOnly
                                            disabled
                                            className="readonly-input"
                                            aria-describedby="profile-email-note"
                                        />
                                        <span id="profile-email-note" className="profile-field-hint">
                                            Email address is fixed and cannot be changed.
                                        </span>
                                    </div>
                                </div>

                                <div className="profile-form-actions">
                                    <button
                                        type="submit"
                                        className="profile-btn-save"
                                        disabled={saving}
                                    >
                                        {saving ? "Saving..." : "Save Changes"}
                                    </button>
                                    <button
                                        type="button"
                                        className="profile-btn-cancel"
                                        onClick={handleCancel}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <form onSubmit={handlePasswordSubmit} className="profile-form">
                                <h2 className="profile-section-title">Security &amp; Password</h2>

                                <div className="profile-fields-stack">
                                    <div className="profile-field">
                                        <label htmlFor="current-password">Current Password</label>
                                        <input
                                            id="current-password"
                                            type="password"
                                            value={currentPassword}
                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                            placeholder="Enter current password"
                                            required
                                        />
                                    </div>

                                    <div className="profile-fields-grid">
                                        <div className="profile-field">
                                            <label htmlFor="new-password">New Password</label>
                                            <input
                                                id="new-password"
                                                type="password"
                                                value={newPassword}
                                                onChange={(e) => setNewPassword(e.target.value)}
                                                placeholder="At least 6 characters"
                                                minLength={6}
                                                required
                                            />
                                        </div>

                                        <div className="profile-field">
                                            <label htmlFor="confirm-password">Confirm New Password</label>
                                            <input
                                                id="confirm-password"
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                placeholder="Re-enter new password"
                                                minLength={6}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="profile-form-actions">
                                    <button
                                        type="submit"
                                        className="profile-btn-save"
                                        disabled={saving}
                                    >
                                        {saving ? "Updating..." : "Update Password"}
                                    </button>
                                    <button
                                        type="button"
                                        className="profile-btn-cancel"
                                        onClick={handleCancel}
                                        disabled={saving}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}
