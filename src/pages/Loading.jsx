import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Loading.css';

export default function LoadingPage() {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'FitnessClub | Loading...';
        const timer = setTimeout(() => {
            navigate('/login', { replace: true });
        }, 3000);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="loading-page-wrapper">
            <div className="loading-container">
                <div className="loader">
                    <div className="ball"></div>
                </div>
                <h1>Fitness<span>Club</span></h1>
                <p>Loading Fitness Portal...</p>
            </div>
        </div>
    );
}
