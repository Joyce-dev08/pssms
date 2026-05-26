const mongoose = require('mongoose');

const parkingRecordSchema = new mongoose.Schema({
    plateNumber: { type: String, required: true },
    slotId: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingSlot', required: true },
    entryTime: { type: Date, default: Date.now },
    exitTime: { type: Date },
    duration: { type: String },
    penaltyAmount: { type: Number, default: 0 },
    displayId: { type: String }
});

module.exports = mongoose.model('ParkingRecord', parkingRecordSchema);
