function ensureGroup(requiredGroups) {
    return function (req, res, next) {
        if (!req.isAuthenticated() || !req.user.groups) {
            return res.status(401).json({ error: 'Not authenticated' });
        }
        const hasRole = requiredGroups.some(g => req.user.groups.includes(g));
        if (!hasRole) {
            return res.status(403).json({ error: 'Forbidden' });
        }
        next();
    };
}

module.exports = { ensureGroup };