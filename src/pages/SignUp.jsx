import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

export default function SignUpPage() {
    const { signUp } = useAuth();
    const navigate = useNavigate();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [feedback, setFeedback] = useState(null);
    const [savedSession, setSavedSession] = useState(null);
    const [secondsLeft, setSecondsLeft] = useState(null);
    const timerRef = useRef(null);

    useEffect(() => {
        document.title = 'FitnessClub | Member Registration';
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    function startRedirectCountdown() {
        if (timerRef.current) clearInterval(timerRef.current);
        let remaining = 2;
        setSecondsLeft(remaining);
        timerRef.current = setInterval(() => {
            remaining -= 1;
            if (remaining <= 0) {
                clearInterval(timerRef.current);
                timerRef.current = null;
                navigate('/home');
            } else {
                setSecondsLeft(remaining);
            }
        }, 1000);
    }

    function pauseRedirect() {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setSecondsLeft(0);
    }

    function handleSubmit(e) {
        e.preventDefault();
        const result = signUp({ fullName, email, password, confirmPassword });

        if (!result.ok) {
            setFeedback({ type: 'error', text: result.error });
            setSavedSession(null);
            return;
        }

        // Clear sensitive fields immediately; passwords are never stored
        setPassword('');
        setConfirmPassword('');
        setFeedback({
            type: 'success',
            text: 'Demo account created! Non-sensitive profile saved as JSON in Local Storage (password not stored).'
        });
        setSavedSession(result.session);
        startRedirectCountdown();
    }

    return (
        <div className="auth-page-wrapper">
            <div className="login-container">
                <h1>Fitness<span>Club</span></h1>
                <h2>Join FitnessClub</h2>
                <p>Create your personal membership portal account.</p>

                <div className="demo-note">
                    Demo-only registration: saves non-sensitive profile data as JSON in browser Local Storage (passwords are never stored and this is not secure authentication).
                </div>

                {feedback && (
                    <div
                        id="authMessage"
                        className={`auth-message ${feedback.type === 'success' ? 'auth-success' : 'auth-error'}`}
                        role="alert"
                    >
                        {feedback.text}
                    </div>
                )}

                <form id="signupForm" onSubmit={handleSubmit} noValidate>
                    <input
                        type="text"
                        id="signupName"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        id="signupEmail"
                        name="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        id="signupPassword"
                        name="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        id="signupConfirmPassword"
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn">Create Account</button>
                </form>

                {savedSession && (
                    <div id="jsonPreviewBox" className="json-preview-box">
                        <div className="json-preview-title">Saved Local Storage JSON (fitclub_current_user)</div>
                        <pre id="jsonPreviewCode" className="json-preview-code">
                            {JSON.stringify(savedSession, null, 2)}
                        </pre>
                        <div className="json-preview-actions">
                            <span id="redirectStatus">
                                {secondsLeft > 0
                                    ? `Redirecting to Home in ${secondsLeft}s...`
                                    : 'Auto-redirect paused.'}
                            </span>
                            {secondsLeft > 0 && (
                                <button
                                    type="button"
                                    id="cancelRedirectBtn"
                                    className="btn-link-inline"
                                    onClick={pauseRedirect}
                                >
                                    Stay on page
                                </button>
                            )}
                        </div>
                    </div>
                )}

                <p>
                    Already have an account?{' '}
                    <Link to="/signin">Sign In</Link>
                </p>

                <p style={{ marginTop: '15px', marginBottom: 0 }}>
                    <Link to="/home">&larr; Back to Home</Link>
                </p>
            </div>
        </div>
    );
}
