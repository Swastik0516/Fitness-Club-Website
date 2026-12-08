import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Login.css';

export default function LoginPage() {
    const { session, signOut, exportJSON } = useAuth();

    useEffect(() => {
        document.title = 'FitnessClub | Welcome Portal';
    }, []);

    return (
        <div className="auth-page-wrapper">
            <div className="login-container">
                <h1>Fitness<span>Club</span></h1>
                <h2>Welcome to FitnessClub</h2>
                <p>Please Sign In or create an account to access members features and programs.</p>

                {session && (
                    <div id="portalSessionBox" className="portal-session-box">
                        <div className="json-preview-title">Active Demo Session (Local Storage JSON)</div>
                        <p>
                            Signed in as <strong id="portalSessionName" style={{ color: '#ffffff' }}>{session.fullName || 'Member'}</strong>{' '}
                            (<span id="portalSessionEmail">{session.email}</span>)
                        </p>
                        <pre id="portalJsonCode" className="json-preview-code" style={{ marginBottom: '12px' }}>
                            {exportJSON()}
                        </pre>
                        <Link to="/home" className="btn" style={{ marginBottom: '10px' }}>
                            Continue to Home
                        </Link>
                        <button
                            type="button"
                            id="portalSignOutBtn"
                            className="btn btn-secondary-outline"
                            style={{ marginBottom: 0 }}
                            onClick={signOut}
                        >
                            Sign Out (Clear Session)
                        </button>
                    </div>
                )}

                <div className="buttons">
                    <Link to="/signin" className="btn">Sign In</Link>
                    <Link
                        to="/signup"
                        className="btn"
                        style={{ backgroundColor: 'transparent', border: '2px solid #282836' }}
                    >
                        Sign Up
                    </Link>
                </div>

                <p style={{ marginTop: '25px', marginBottom: 0 }}>
                    <Link to="/home">&larr; Continue as Guest to Website</Link>
                </p>
            </div>
        </div>
    );
}
