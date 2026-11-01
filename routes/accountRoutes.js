const express = require('express');
const validateAccount = require('../middleware/validateAccount');
const router = express.Router();
const accountController = require('../controllers/accountController');
const verifyToken = require('../middleware/verifyToken');

router.use(verifyToken);
router.get('/', accountController.getAccounts);
router.get('/:id', accountController.getAccount);
router.post('/', validateAccount, accountController.createAccount);
router.put('/:id', validateAccount, accountController.updateAccount);
router.delete('/:id', accountController.deleteAccount);


module.exports = router;