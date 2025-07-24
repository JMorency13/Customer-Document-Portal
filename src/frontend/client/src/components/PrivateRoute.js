import React, { useState, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function PrivateRoute({ children }) {
    const [auth, setAuth] = useState(null);      // null = loading, true/false = known
    const location = useLocation();

    useEffect(() => {
        axios
            .get('http://localhost:5000/api/auth/status', { withCredentials: true })
            .then(res => setAuth(res.data.authenticated))
            .catch(() => setAuth(false));
    }, []);

    if (auth === null) {
        // still waiting on the backend
        return <div>Loading…</div>;
    }

    if (!auth) {
        // not signed in → kick them to your Express /login (Okta middleware)
        window.location.href = 'http://localhost:5000/signin';
        return null;
    }

    // signed in → render the protected UI
    return children;
}
