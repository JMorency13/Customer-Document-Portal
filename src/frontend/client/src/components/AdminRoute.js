import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminRoute({ children }) {
    const [auth, setAuth] = useState(null);
    const [showUnauthorized, setShowUnauthorized] = useState(false);

    useEffect(() => {
        axios
            .get('http://localhost:5000/api/auth/status', { withCredentials: true })
            .then(res => setAuth(res.data))
            .catch(() => setAuth({ authenticated: false, groups: [] }));
    }, []);

    if (!auth) return <div>Loading…</div>;
    if (!auth.authenticated) {
        if (!showUnauthorized) setShowUnauthorized(true);
        setTimeout(() => {
            window.location.href = 'http://localhost:3000/upload';
        }, 1500);
        return (
            <div>
                {showUnauthorized && (
                    <div style={{ color: 'black', marginBottom: '1em' }}>
                        Unauthorized: You must be an admin to access this page.
                    </div>
                )}
            </div>
        );
    }

    const groups = Array.isArray(auth.groups) ? auth.groups : [];

    if (!groups.includes('Site Admin')) {
        return window.location.href = 'http://localhost:3000/upload';
    }

    return children;
}