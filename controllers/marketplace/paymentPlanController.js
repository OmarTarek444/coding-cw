const paymentPlanModel = require('../../models/marketplace/paymentPlanModel');

const getActivePlans = async (req, res, next) => {
    try {
        const plans = await paymentPlanModel.getActivePlans();
        res.status(200).json(plans);
    } catch (error) {
        next(error);
    }
};

module.exports = { getActivePlans };