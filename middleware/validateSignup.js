const bcrypt = require('bcryptjs');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

const validateSignup = (req, res, next) => {
    const name = req.body.name;
    const email = req.body.email;
    const password = req.body.password;

    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'name is required' });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({ error: 'name must be 100 characters or less' });
    }

    if (typeof email !== 'string' || !emailRegex.test(email.trim())) {
        return res.status(400).json({ error: 'valid email is required' });
    }

    if (email.trim().length > 255) {
        return res.status(400).json({ error: 'email must be 255 characters or less' });
    }

    if (typeof password !== 'string' || !passRegex.test(password)) {
        return res.status(400).json({ error: 'password must be at least 8 characters long and contain at least one lowercase letter, one uppercase letter, one digit, and one special character' });
    }

    if (bcrypt.truncates(password)) {
        return res.status(400).json({ error: 'password is too long' });
    }

    req.body.email = email.trim().toLowerCase();

    next();
};

module.exports = validateSignup;