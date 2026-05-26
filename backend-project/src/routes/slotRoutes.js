const express = require('express');
const router = express.Router();
const slotController = require('../controllers/slotController');

router.post('/', slotController.addSlot);
router.get('/', slotController.getSlots);
router.put('/:slot_id', slotController.updateSlot);
router.delete('/:slot_id', slotController.deleteSlot);

module.exports = router;
