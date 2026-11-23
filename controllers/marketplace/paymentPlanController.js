const paymentPlanModel = require('../../models/marketplace/paymentPlanModel');

const getActivePlans = async (req, res, next) => {
    try {
        const plans = await paymentPlanModel.getActivePlans();
        res.status(200).json(plans);
    } catch (error) {
        next(error);
    }
};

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

module.exports = { getActivePlans, getAllPlans, createPlan, updatePlan, activatePlan, deactivatePlan };