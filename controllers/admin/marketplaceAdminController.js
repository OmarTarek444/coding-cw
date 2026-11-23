const sellerRequestModel = require('../../models/marketplace/sellerRequestModel');
const userModel = require('../../models/auth/userModel');
const paymentPlanModel = require('../../models/marketplace/paymentPlanModel');
const listingModel = require('../../models/marketplace/listingModel');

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

const getAllPlans = async (req, res, next) => {
    try {
        const plans = await paymentPlanModel.getAllPlans();
        res.status(200).json(plans);
    } catch (error) {
        next(error);
    }
};

const createPlan = async (req, res, next) => {
    try {
        const newId = await paymentPlanModel.createPlan(req.body.name, req.body.months);
        const plan = await paymentPlanModel.getPlanById(newId);
        res.status(201).json(plan);
    } catch (error) {
        next(error);
    }
};

const updatePlan = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid plan ID' });
        }

        const plan = await paymentPlanModel.getPlanById(id);
        if (!plan) {
            return res.status(404).json({ error: 'Plan not found' });
        }

        await paymentPlanModel.updatePlan(id, req.body.name, req.body.months);
        const updated = await paymentPlanModel.getPlanById(id);
        res.status(200).json(updated);
    } catch (error) {
        next(error);
    }
};

const setStatus = async (req, res, next, status) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid plan ID' });
        }

        const plan = await paymentPlanModel.getPlanById(id);
        if (!plan) {
            return res.status(404).json({ error: 'Plan not found' });
        }

        if (plan.status === status) {
            return res.status(400).json({ error: 'Plan is already ' + status });
        }

        await paymentPlanModel.updateStatus(id, status);
        res.status(200).json({ message: 'Plan is now ' + status });
    } catch (error) {
        next(error);
    }
};

const activatePlan = (req, res, next) => setStatus(req, res, next, 'active');
const deactivatePlan = (req, res, next) => setStatus(req, res, next, 'inactive');

const removeListing = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid listing ID' });
        }

        const listing = await listingModel.getListingById(id);
        if (!listing) {
            return res.status(404).json({ error: 'Listing not found' });
        }

        if (listing.status !== 'available') {
            return res.status(400).json({ error: 'Only available listings can be removed' });
        }

        await listingModel.updateStatus(id, 'removed');
        res.status(200).json({ message: 'Listing removed' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getAllRequests, approveRequest, rejectRequest, getAllPlans, createPlan, updatePlan, activatePlan, deactivatePlan, removeListing };