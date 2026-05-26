const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');

router.post('/', carController.addCar);
router.get('/', carController.getCars);
router.put('/:plate_number', carController.updateCar);
router.delete('/:plate_number', carController.deleteCar);

module.exports = router;
