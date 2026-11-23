const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const validateAccount = require('../../middleware/finance/validateAccount');
const accountController = require('../../controllers/finance/accountController');

const router = express.Router();

router.use(verifyToken);

router.get('/', accountController.getAccounts);
router.get('/:id', accountController.getAccount);
router.post('/', validateAccount, accountController.createAccount);
router.put('/:id', validateAccount, accountController.updateAccount);
router.delete('/:id', accountController.deleteAccount);

module.exports = router;