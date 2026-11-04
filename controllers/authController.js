const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const authLogModel = require('../models/authLogModel');
const signToken = (id, role, expiresIn) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: expiresIn,
    });
};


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

const login = async (req, res, next) => {
    try {
        const email = req.body.email;
        const password = req.body.password;

        if (typeof email !== 'string' || typeof password !== 'string' || email.trim() === '' || password === '') {
            return res.status(400).json({ error: 'Please provide email and password' });
        }

        const cleanEmail = email.trim().toLowerCase();
        const user = await userModel.getUserByEmail(cleanEmail);

        if (!user) {
            await authLogModel.createLog(null, cleanEmail, 'login', 'failure', req.ip);
            return res.status(401).json({ error: 'Invalid credentials' });
        }


        bcrypt.compare(password, user.password_hash, async (err, isMatch) => {
            if (err) {
                return next(err);
            }

            try {
                if (!isMatch) {
                    await authLogModel.createLog(user.id, cleanEmail, 'login', 'failure', req.ip);
                    return res.status(401).json({ error: 'Invalid credentials' });
                }


                let maxAge = 3600000;
                let expiresIn = process.env.JWT_EXPIRES_IN;
                if (req.body.remember_me === true) {
                    maxAge = 604800000;
                    expiresIn = '7d';
                }

                const token = signToken(user.id, user.role, expiresIn);
                res.cookie('token', token, {
                    httpOnly: true,
                    sameSite: 'strict',
                    secure: false,
                    maxAge: maxAge
                });

                let visits = Number(req.cookies.visits);
                if (!Number.isInteger(visits) || visits < 0) {
                    visits = 0;
                }
                visits = visits + 1;
                res.cookie('visits', visits, {
                    httpOnly: true,
                    sameSite: 'strict',
                    secure: false,
                    maxAge: 2592000000
                });

                await authLogModel.createLog(user.id, cleanEmail, 'login', 'success', req.ip);
                return res.status(200).json({
                    message: 'Login successful',
                    user: { id: user.id, name: user.name, email: user.email, role: user.role }
                });
            } catch (error) {
                next(error);
            }
        });
    } catch (error) {
        next(error);
    }

};



const logout = async (req, res, next) => {
    try {
        res.cookie('token', '', { httpOnly: true, sameSite: 'strict', secure: false, maxAge: 0 });

        await authLogModel.createLog(req.user.id, null, 'logout', 'success', req.ip);
        return res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        next(error);
    }
};


module.exports = { signUp, login, logout }; 
