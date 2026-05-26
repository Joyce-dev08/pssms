const express = require('express');
const router = express.Router();
const recordController = require('../controllers/recordController');

router.post('/', recordController.createRecord);
router.get('/', recordController.getRecords);
router.put('/:record_id/exit', recordController.updateExit);
router.put('/:record_id', recordController.updateRecord);
router.delete('/:record_id', recordController.deleteRecord);

module.exports = router;
