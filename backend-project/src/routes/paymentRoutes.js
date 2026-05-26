const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

router.post('/', paymentController.addPayment);
router.get('/', paymentController.getPayments);
router.get('/bill/:record_id', paymentController.getBill);
router.put('/:payment_id', paymentController.updatePayment);
router.delete('/:payment_id', paymentController.deletePayment);

module.exports = router;
