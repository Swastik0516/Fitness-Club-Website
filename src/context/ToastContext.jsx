import React, { createContext, useContext, useRef, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
    const [message, setMessage] = useState('');
    const [visible, setVisible] = useState(false);
    const timerRef = useRef(null);

    function showToast(msg) {
        setMessage(msg);
        setVisible(true);
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
            setVisible(false);
        }, 3000);
    }

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div
                id="fitclubToast"
                className={`toast-notification${visible ? ' show' : ''}`}
                role="status"
                aria-live="polite"
            >
                <span className="toast-icon">&#10003;</span> {message}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) {
        throw new Error('useToast must be used inside ToastProvider');
    }
    return ctx;
}
