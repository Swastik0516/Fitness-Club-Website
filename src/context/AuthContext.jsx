import React, { createContext, useContext, useState } from 'react';

const SESSION_KEY = 'fitclub_current_user';
const USERS_KEY = 'fitclub_demo_users';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeReadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return fallback;
        const parsed = JSON.parse(raw);
        return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (err) {
        console.error('Error reading JSON from localStorage:', err);
        return fallback;
    }
}

function safeWriteJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (err) {
        console.error('Error writing JSON to localStorage:', err);
        return false;
    }
}

function deriveNameFromEmail(email) {
    const localPart = (email || '').split('@')[0] || 'Member';
    const cleaned = localPart.replace(/[._-]+/g, ' ').trim();
    if (!cleaned) return 'Member';
    return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
}

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [session, setSession] = useState(() => {
        const saved = safeReadJSON(SESSION_KEY, null);
        return saved && typeof saved === 'object' ? saved : null;
    });

    const [demoUsers, setDemoUsers] = useState(() => {
        const saved = safeReadJSON(USERS_KEY, []);
        return Array.isArray(saved) ? saved : [];
    });

    function upsertDemoUser(fullName, email) {
        const normalizedEmail = String(email || '').trim().toLowerCase();
        const cleanName = String(fullName || '').trim();
        const currentUsers = safeReadJSON(USERS_KEY, []);
        const usersList = Array.isArray(currentUsers) ? [...currentUsers] : [];
        const existingIndex = usersList.findIndex(
            (u) => String(u.email || '').toLowerCase() === normalizedEmail
        );
        const now = new Date().toISOString();

        const resolvedName =
            cleanName ||
            (existingIndex > -1 && usersList[existingIndex].fullName) ||
            deriveNameFromEmail(normalizedEmail);

        const record = {
            fullName: resolvedName,
            email: normalizedEmail,
            registeredAt:
                existingIndex > -1 && usersList[existingIndex].registeredAt
                    ? usersList[existingIndex].registeredAt
                    : now
        };

        if (existingIndex > -1) {
            usersList[existingIndex] = record;
        } else {
            usersList.push(record);
        }

        safeWriteJSON(USERS_KEY, usersList);
        setDemoUsers(usersList);
        return record;
    }

    // Demo-only client-side Sign In (never persists passwords)
    function signIn({ email, password }) {
        const cleanEmail = String(email || '').trim().toLowerCase();
        if (!EMAIL_REGEX.test(cleanEmail)) {
            return { ok: false, error: 'Please enter a valid email address.' };
        }
        if (!password || password.length < 4) {
            return {
                ok: false,
                error: 'Demo validation: please enter a password (at least 4 characters).'
            };
        }

        const profile = upsertDemoUser('', cleanEmail);
        const nextSession = {
            fullName: profile.fullName,
            email: profile.email,
            signedInAt: new Date().toISOString(),
            authMode: 'demo-local-storage-json'
        };

        safeWriteJSON(SESSION_KEY, nextSession);
        setSession(nextSession);
        return { ok: true, session: nextSession };
    }

    // Demo-only client-side Sign Up (never persists passwords)
    function signUp({ fullName, email, password, confirmPassword }) {
        const cleanName = String(fullName || '').trim();
        const cleanEmail = String(email || '').trim().toLowerCase();

        if (cleanName.length < 2) {
            return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
        }
        if (!EMAIL_REGEX.test(cleanEmail)) {
            return { ok: false, error: 'Please enter a valid email address.' };
        }
        if (!password || password.length < 6) {
            return {
                ok: false,
                error: 'Demo validation: password must be at least 6 characters.'
            };
        }
        if (password !== confirmPassword) {
            return { ok: false, error: 'Passwords do not match. Please re-enter.' };
        }

        const profile = upsertDemoUser(cleanName, cleanEmail);
        const nextSession = {
            fullName: profile.fullName,
            email: profile.email,
            signedInAt: new Date().toISOString(),
            authMode: 'demo-local-storage-json'
        };

        safeWriteJSON(SESSION_KEY, nextSession);
        setSession(nextSession);
        return { ok: true, session: nextSession };
    }

    function signOut() {
        try {
            localStorage.removeItem(SESSION_KEY);
        } catch (err) {
            console.error('Error clearing session from localStorage:', err);
        }
        setSession(null);
    }

    function exportJSON() {
        return JSON.stringify(
            {
                currentUser: session,
                demoUsers: demoUsers
            },
            null,
            2
        );
    }

    return (
        <AuthContext.Provider
            value={{
                session,
                demoUsers,
                signIn,
                signUp,
                signOut,
                exportJSON
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth must be used inside AuthProvider');
    }
    return ctx;
}
