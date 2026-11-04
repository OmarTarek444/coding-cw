const validateProfile = (req, res, next) => {
    const name = req.body.name;

    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'name is required' });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({ error: 'name must be 100 characters or less' });
    }

    next();
};

module.exports = validateProfile;