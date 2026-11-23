const listingModel = require('../../models/marketplace/listingModel');
const paymentPlanModel = require('../../models/marketplace/paymentPlanModel');
const accountModel = require('../../models/finance/accountModel');

const addPlans = async (listing) => {
    listing.plans = await listingModel.getListingPlans(listing.id);
    return listing;
};

const checkListingInput = async (body, userID) => {
    const account = await accountModel.getAccountById(body.account_id, userID);
    if (!account) {
        return { status: 404, error: 'Account not found' };
    }

    for (let i = 0; i < body.plan_ids.length; i++) {
        const plan = await paymentPlanModel.getPlanById(body.plan_ids[i]);
        if (!plan || plan.status !== 'active') {
            return { status: 400, error: 'Plan ' + body.plan_ids[i] + ' is not available' };
        }
    }

    return null;
};

const buildListing = (body) => {
    return {
        accountId: body.account_id,
        title: body.title,
        description: body.description,
        price: body.price
    };
};

const savePlans = async (listingID, planIds) => {
    for (let i = 0; i < planIds.length; i++) {
        await listingModel.addListingPlan(listingID, planIds[i]);
    }
};

const getListings = async (req, res, next) => {
    try {
        const listings = await listingModel.getAvailableListings();
        for (let i = 0; i < listings.length; i++) {
            await addPlans(listings[i]);
        }
        res.status(200).json(listings);
    } catch (error) {
        next(error);
    }
};

const getMyListings = async (req, res, next) => {
    try {
        const listings = await listingModel.getListingsBySeller(req.user.id);
        for (let i = 0; i < listings.length; i++) {
            await addPlans(listings[i]);
        }
        res.status(200).json(listings);
    } catch (error) {
        next(error);
    }
};

const getListing = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid listing ID' });
        }

        const listing = await listingModel.getListingById(id);
        if (!listing || (listing.status !== 'available' && listing.seller_id !== req.user.id)) {
            return res.status(404).json({ error: 'Listing not found' });
        }

        await addPlans(listing);
        res.status(200).json(listing);
    } catch (error) {
        next(error);
    }
};

const createListing = async (req, res, next) => {
    try {
        const problem = await checkListingInput(req.body, req.user.id);
        if (problem) {
            return res.status(problem.status).json({ error: problem.error });
        }

        const newId = await listingModel.createListing(req.user.id, buildListing(req.body));
        await savePlans(newId, req.body.plan_ids);

        const listing = await listingModel.getListingById(newId);
        await addPlans(listing);
        res.status(201).json(listing);
    } catch (error) {
        next(error);
    }
};

const updateListing = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid listing ID' });
        }

        const listing = await listingModel.getListingById(id);
        if (!listing || listing.seller_id !== req.user.id) {
            return res.status(404).json({ error: 'Listing not found' });
        }

        if (listing.status !== 'available') {
            return res.status(400).json({ error: 'Only available listings can be changed' });
        }

        const problem = await checkListingInput(req.body, req.user.id);
        if (problem) {
            return res.status(problem.status).json({ error: problem.error });
        }

        await listingModel.updateListing(id, buildListing(req.body));
        await listingModel.removeListingPlans(id);
        await savePlans(id, req.body.plan_ids);

        const updated = await listingModel.getListingById(id);
        await addPlans(updated);
        res.status(200).json(updated);
    } catch (error) {
        next(error);
    }
};

const deleteListing = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid listing ID' });
        }

        const listing = await listingModel.getListingById(id);
        if (!listing || listing.seller_id !== req.user.id) {
            return res.status(404).json({ error: 'Listing not found' });
        }

        if (listing.status === 'sold') {
            return res.status(409).json({ error: 'This item has been sold, so it cannot be deleted' });
        }

        await listingModel.deleteListing(id);
        res.status(200).json({ message: 'Listing deleted successfully' });
    } catch (error) {
        next(error);
    }
};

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

module.exports = { getListings, getMyListings, getListing, createListing, updateListing, deleteListing, removeListing };