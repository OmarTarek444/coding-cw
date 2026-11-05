const bcrypt = require('bcryptjs');

const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

const validatePassword = (req, res, next) => {
    const currentPassword = req.body.current_password;
    const newPassword = req.body.new_password;

    if (typeof currentPassword !== 'string' || currentPassword === '') {
        return res.status(400).json({ error: 'current_password is required' });
    }

    if (typeof newPassword !== 'string' || !passRegex.test(newPassword)) {
        return res.status(400).json({ error: 'new_password must be at least 8 characters long and contain at least one lowercase letter, one uppercase letter, one digit, and one special character' });
    }

    if (bcrypt.truncates(newPassword)) {
        return res.status(400).json({ error: 'new_password is too long' });
    }

    if (newPassword === currentPassword) {
        return res.status(400).json({ error: 'new_password must be different from current_password' });
    }

    next();
};

module.exports = validatePassword;