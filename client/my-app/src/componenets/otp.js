import { useRef, useState, useEffect, useMemo } from "react";
import "./otp.css";
import { useNavigate, useLocation } from "react-router-dom";
import { verifyOtp, fetchOtp, api, getTempRegistrationData, clearTempRegistrationData, setAuthToken } from "../service/workspace";
import { useAppContext } from "../service/contextProvider.js";
import { useAuth } from "../context/AuthContext.js";

export function OtpComponent(props) {
    const propEmail = props?.email;
    const location = useLocation();
    const navigate = useNavigate();
    const { setUser } = useAppContext();
    const { setUser: setAuthUser } = useAuth();

    const registerPayload = useMemo(() => getTempRegistrationData() || {}, []);

    useEffect(() => {
        if (!registerPayload?.name || !registerPayload?.password) {
            navigate("/register");
        }
    }, [registerPayload, navigate]);

    const initialEmail = propEmail || location.state?.email || registerPayload.email || "";
    const [email, setEmail] = useState(initialEmail);
    const [hasEmailInState] = useState(!!initialEmail);

    const otp = useRef('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    if (!registerPayload?.name || !registerPayload?.password) {
        return null;
    }

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);
        try {
            const res = await verifyOtp(otp.current.value, email);
            console.log(res);
            setMessage("Verification successful! Logging in...");

            const endpoint = '/api/user/register';
            const response = await api.post(endpoint, registerPayload);
            const data = response.data;

            if (data.token) {
                setAuthToken(data.token);
            }
            if (data.user) {
                setUser(data.user);
                setAuthUser(data.user);
            }
            clearTempRegistrationData();

            setTimeout(() => {
                navigate("/dashboard");
            }, 1200);


        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || err.response?.data?.message || err.message || "Invalid or expired OTP");
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async (e) => {
        e.preventDefault();
        if (!email) {
            setError("Please enter your email to request an OTP");
            return;
        }
        setError('');
        setMessage('');
        setLoading(true);
        try {
            const msg = await fetchOtp(email);
            setMessage(msg || "OTP has been resent successfully!");
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || err.response?.data?.message || err.message || "Failed to resend OTP");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="App">
            <header className="App-header">
                <div className="auth-card" style={{ animation: 'scaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                    <div className="form-container">
                        <h2 className="form-title">Verify OTP</h2>

                        {error && <div className="alert alert-error">{error}</div>}
                        {message && <div className="alert alert-success">{message}</div>}

                        <form className="otp-form" onSubmit={handleVerifyOtp}>
                            {hasEmailInState ? (
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '10px', fontSize: '15px', textAlign: 'center', lineHeight: '1.5' }}>
                                    We have sent a verification code to <br />
                                    <strong style={{ color: 'var(--text-primary)' }}>{email}</strong>
                                </p>
                            ) : (
                                <div className="input-group" style={{ width: '100%', marginBottom: '10px' }}>
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        style={{ width: '100%' }}
                                    />
                                </div>
                            )}

                            <div className="input-group" style={{ width: '100%' }}>
                                <label style={{ textAlign: hasEmailInState ? 'center' : 'left', display: 'block' }}>Verification Code</label>
                                <input
                                    type="text"
                                    placeholder="Enter OTP"
                                    ref={otp}
                                    maxLength="6"
                                    required
                                    style={{ width: '100%' }}
                                />
                            </div>

                            <div className="button">
                                <button type="submit" disabled={loading}>
                                    {loading ? "Verifying..." : "Verify"}
                                </button>
                                <button type="button" onClick={handleResendOtp} disabled={loading}>
                                    Resend OTP
                                </button>
                            </div>
                        </form>

                        <p className="toggle-text" style={{ marginTop: '20px', textAlign: 'center' }}>
                            Want to go back?{' '}
                            <button type="button" onClick={() => navigate("/register")} className="btn-toggle">
                                Register Screen
                            </button>
                        </p>
                    </div>
                </div>
            </header>
        </div>
    );
}
