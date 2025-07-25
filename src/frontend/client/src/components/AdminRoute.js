import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminRoute({ children }) {
    const [auth, setAuth] = useState(null);

    useEffect(() => {
        axios
            .get('/api/auth/status', { withCredentials: true })
            .then(res => setAuth(res.data))
            .catch(() => setAuth({ authenticated: false, groups: [] }));
    }, []);

    if (!auth) return <div>Loading…</div>;
    if (!auth.authenticated) {
        window.location.href = '/signin';
        return null;
    }

    // ← DEFAULT TO [] IF undefined
    const groups = Array.isArray(auth.groups) ? auth.groups : [];

    if (!groups.includes('Site Admin')) {
        return <Navigate to="/" replace />;
    }

    return children;
}