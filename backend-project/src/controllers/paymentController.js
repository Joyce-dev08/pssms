const Payment = require('../models/Payment');
const ParkingRecord = require('../models/ParkingRecord');
const Car = require('../models/Car');

exports.addPayment = async (req, res) => {
    const { record_id, amount_paid } = req.body;
    try {
        const count = await Payment.countDocuments();
        const displayId = `ID-${(count + 1).toString().padStart(2, '0')}`;
        
        const payment = new Payment({ 
            recordId: record_id, 
            amountPaid: amount_paid,
            displayId: displayId 
        });
        await payment.save();
        res.status(201).json({ message: `Payment recorded. ID: ${displayId}` });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getPayments = async (req, res) => {
    try {
        const payments = await Payment.find().populate('recordId').sort({ displayId: 1 });
        const paymentList = payments.map(p => ({
            payment_id: p._id,
            display_id: p.displayId || `ID-${p._id.toString().slice(-2).toUpperCase()}`,
            record_id: p.recordId?._id,
            record_display_id: p.recordId?.displayId || `ID-${p.recordId?._id?.toString().slice(-2).toUpperCase()}`,
            plate_number: p.recordId?.plateNumber,
            duration: p.recordId?.duration,
            amount_paid: p.amountPaid,
            payment_date: p.paymentDate,
            entry_time: p.recordId?.entryTime,
            exit_time: p.recordId?.exitTime
        }));
        res.json(paymentList);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getBill = async (req, res) => {
    try {
        const record = await ParkingRecord.findById(req.params.record_id).populate('slotId');
        if (!record) return res.status(404).json({ message: 'Record not found' });

        const car = await Car.findOne({ plateNumber: record.plateNumber });
        const payments = await Payment.find({ recordId: record._id });
        const totalPaid = payments.reduce((sum, p) => sum + p.amountPaid, 0);
        const latestPayment = payments[payments.length - 1];

        res.json({
            record_id: record._id,
            display_id: record.displayId || `ID-${record._id.toString().slice(-2).toUpperCase()}`,
            plate_number: record.plateNumber,
            driver_name: car ? car.driverName : 'Unknown',
            phone_number: car ? car.phoneNumber : 'N/A',
            entry_time: record.entryTime,
            exit_time: record.exitTime,
            duration: record.duration,
            slot_number: record.slotId?.slotNumber || 'N/A',
            is_vip: record.slotId?.isVIP || false,
            penalty_amount: record.penaltyAmount || 0,
            amount_paid: totalPaid,
            payment_date: latestPayment ? latestPayment.paymentDate : null
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.updatePayment = async (req, res) => {
    try {
        const payment = await Payment.findByIdAndUpdate(req.params.payment_id, req.body, { new: true });
        if (!payment) return res.status(404).json({ message: 'Payment not found' });
        res.json({ message: 'Payment updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.deletePayment = async (req, res) => {
    try {
        await Payment.findByIdAndDelete(req.params.payment_id);
        res.json({ message: 'Payment deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
