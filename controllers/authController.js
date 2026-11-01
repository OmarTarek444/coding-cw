const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');
const authLogModel = require('../models/authLogModel');

const signUp = async (req, res, next) => {
    try {
        const name = req.body.name.trim();
        const email = req.body.email;
        const password = req.body.password;
    
        const existingUser = await userModel.getUserByEmail(email);
        if (existingUser) {
            await authLogModel.createLog(null, email, 'signup', 'failure', req.ip);
            return res.status(400).json({ error: 'Email already exists' });
        }

        bcrypt.hash(password, 10, async (err, hashedPassword) => {
            if (err) {
                return next(err);
            }

            try {
                const newId = await userModel.createUser(name, email, hashedPassword);
                await authLogModel.createLog(newId, email, 'signup', 'success', req.ip);
                return res.status(201).json({ message: 'User created successfully', userId: newId });
            } catch (error) {
                next(error);
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { signUp };