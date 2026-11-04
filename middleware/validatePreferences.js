const validatePreferences = (req, res, next) => {
    const theme = req.body.theme;

    if (theme !== 'light' && theme !== 'dark') {
        return res.status(400).json({ error: 'theme must be "light" or "dark"' });
    }

    next();
};

module.exports = validatePreferences;