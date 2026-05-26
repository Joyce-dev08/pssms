const mongoose = require('mongoose');

const parkingSlotSchema = new mongoose.Schema({
    slotNumber: { type: String, required: true, unique: true },
    slotStatus: { type: String, enum: ['Available', 'Occupied'], default: 'Available' },
    isVIP: { type: Boolean, default: false }
});

module.exports = mongoose.model('ParkingSlot', parkingSlotSchema);
