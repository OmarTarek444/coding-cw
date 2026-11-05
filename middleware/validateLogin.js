const validateLogin = (req, res, next) => {
    const email = req.body.email;
    const password = req.body.password;
    const rememberMe = req.body.remember_me;

    if (typeof email !== 'string' || email.trim() === '' || typeof password !== 'string' || password === '') {
        return res.status(400).json({ error: 'Please provide email and password' });
    }

    if (rememberMe !== undefined && rememberMe !== true && rememberMe !== false) {
        return res.status(400).json({ error: 'remember_me must be true or false' });
    }

    req.body.email = email.trim().toLowerCase();

    next();
};

module.exports = validateLogin;
