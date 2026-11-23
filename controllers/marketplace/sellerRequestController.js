const sellerRequestModel = require('../../models/marketplace/sellerRequestModel');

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

module.exports = { createRequest, getMyRequests };