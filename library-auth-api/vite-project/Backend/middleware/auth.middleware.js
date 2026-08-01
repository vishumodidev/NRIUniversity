const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token = req.header('Authorization');
    if (!token) {
        return res.status(401).json({ message: "No token provided" });
    }

    // Support standard Bearer token format
    if (token.startsWith('Bearer ')) {
        token = token.slice(7, token.length).trim();
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Failed to authenticate token" });
        }
        req.user = user;
        next();
    });
};

const authorizeRole = (role) => {
    return (req, res, next) => {
        if (!req.user || req.user.role !== role) {
            return res.status(403).json({ message: "Forbidden" });
        }
        next();
    };
};

const protectAdmin = (req, res, next) => {
    protect(req, res, () => {
        if (!req.user || req.user.role !== 'admin') {
            return res.status(403).json({ message: "Forbidden" });
        }
        next();
    });
};

module.exports = {
    protect,
    authorizeRole,
    protectAdmin
};