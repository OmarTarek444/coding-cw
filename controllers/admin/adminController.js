const adminModel = require('../../models/admin/adminModel');

const getUsers = async (req, res, next) => {
    try {
        const users = await adminModel.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid user ID' });
        }

        if (id === req.user.id) {
            return res.status(400).json({ error: 'You cannot delete your own account' });
        }

        const affectedRows = await adminModel.deleteUser(id);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        next(error);
    }
};

const getLogs = async (req, res, next) => {
    try {
        const logs = await adminModel.getAuthLogs();
        res.status(200).json(logs);
    } catch (error) {
        next(error);
    }
};

const getStats = async (req, res, next) => {
    try {
        const stats = await adminModel.getStats();
        res.status(200).json(stats);
    } catch (error) {
        next(error);
    }
};

module.exports = { getUsers, deleteUser, getLogs, getStats };