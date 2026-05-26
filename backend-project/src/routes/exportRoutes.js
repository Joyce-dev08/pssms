const express = require('express');
const router = express.Router();
const exportController = require('../controllers/exportController');

router.get('/csv', exportController.exportPaymentsCSV);
router.post('/exit/:record_id', exportController.exitAndGenerateBill);

module.exports = router;
