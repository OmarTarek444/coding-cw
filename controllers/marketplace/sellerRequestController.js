const sellerRequestModel = require('../../models/marketplace/sellerRequestModel');
const userModel = require('../../models/auth/userModel');

const createRequest = async (req, res, next) => {
    try {
        if (req.user.role !== 'user') {
            return res.status(400).json({ error: 'Only normal users can ask to become a seller' });
        }

        const pending = await sellerRequestModel.getPendingRequest(req.user.id);
        if (pending) {
            return res.status(409).json({ error: 'You already have a pending seller request' });
        }

        const newId = await sellerRequestModel.createRequest(req.user.id);
        res.status(201).json({ message: 'Seller request sent', requestId: newId });
    } catch (error) {
        next(error);
    }
};

const getMyRequests = async (req, res, next) => {
    try {
        const requests = await sellerRequestModel.getRequestsByUser(req.user.id);
        res.status(200).json(requests);
    } catch (error) {
        next(error);
    }
};

const getAllRequests = async (req, res, next) => {
    try {
        const requests = await sellerRequestModel.getAllRequests();
        res.status(200).json(requests);
    } catch (error) {
        next(error);
    }
};

const decideRequest = async (req, res, next, status) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid request ID' });
        }

        const request = await sellerRequestModel.getRequestById(id);
        if (!request) {
            return res.status(404).json({ error: 'Request not found' });
        }

        if (request.status !== 'pending') {
            return res.status(400).json({ error: 'Only pending requests can be approved or rejected' });
        }

        await sellerRequestModel.updateStatus(id, status);

        if (status === 'approved' && request.role === 'user') {
            await userModel.updateRole(request.user_id, 'seller');
        }

        res.status(200).json({ message: 'Seller request ' + status });
    } catch (error) {
        next(error);
    }
};

const approveRequest = (req, res, next) => decideRequest(req, res, next, 'approved');
const rejectRequest = (req, res, next) => decideRequest(req, res, next, 'rejected');

module.exports = { createRequest, getMyRequests, getAllRequests, approveRequest, rejectRequest };