const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    recordId: { type: mongoose.Schema.Types.ObjectId, ref: 'ParkingRecord', required: true },
    amountPaid: { type: Number, required: true },
    paymentDate: { type: Date, default: Date.now },
    displayId: { type: String }
});

module.exports = mongoose.model('Payment', paymentSchema);
