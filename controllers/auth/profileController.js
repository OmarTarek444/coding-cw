const bcrypt = require('bcryptjs');
const userModel = require('../../models/auth/userModel');
const authLogModel = require('../../models/auth/authLogModel');

const preferenceCookie = {
    httpOnly: true,
    sameSite: 'strict',
    secure: false,
    maxAge: 30 * 24 * 60 * 60 * 1000
};

const getProfile = async (req, res, next) => {
    try {
        const user = await userModel.getUserById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        let theme = req.cookies.theme;
        if (theme !== 'dark') {
            theme = 'light';
        }

        let visits = Number(req.cookies.visits);
        if (!Number.isInteger(visits) || visits < 0) {
            visits = 0;
        }

        res.status(200).json({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            theme: theme,
            visits: visits
        });
    } catch (error) {
        next(error);
    }
};

const updateProfile = async (req, res, next) => {
    try {
        await userModel.updateName(req.user.id, req.body.name.trim());

        const user = await userModel.getUserById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.status(200).json({ id: user.id, name: user.name, email: user.email, role: user.role });
    } catch (error) {
        next(error);
    }
};

const changePassword = async (req, res, next) => {
    try {
        const user = await userModel.getUserById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        bcrypt.compare(req.body.current_password, user.password_hash, async (err, isMatch) => {
            if (err) {
                return next(err);
            }

            try {
                if (!isMatch) {
                    await authLogModel.createLog(user.id, user.email, 'password_change', 'failure', req.ip);
                    return res.status(400).json({ error: 'current_password is wrong' });
                }

                bcrypt.hash(req.body.new_password, 10, async (hashErr, hashedPassword) => {
                    if (hashErr) {
                        return next(hashErr);
                    }

                    try {
                        await userModel.updatePassword(user.id, hashedPassword);
                        await authLogModel.createLog(user.id, user.email, 'password_change', 'success', req.ip);
                        return res.status(200).json({ message: 'Password changed successfully' });
                    } catch (error) {
                        next(error);
                    }
                });
            } catch (error) {
                next(error);
            }
        });
    } catch (error) {
        next(error);
    }
};

const setPreferences = async (req, res, next) => {
    try {
        res.cookie('theme', req.body.theme, preferenceCookie);
        res.status(200).json({ message: 'Preferences saved', theme: req.body.theme });
    } catch (error) {
        next(error);
    }
};

module.exports = { getProfile, updateProfile, changePassword, setPreferences };