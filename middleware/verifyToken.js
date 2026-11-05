const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ error: 'Please log in first.' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ error: 'Invalid token/expired. Please log in again.' });
        }

        req.user = { id: decoded.id, role: decoded.role };
        next();
    });
};

module.exports = verifyToken;