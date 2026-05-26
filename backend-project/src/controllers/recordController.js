const ParkingRecord = require('../models/ParkingRecord');
const ParkingSlot = require('../models/ParkingSlot');
const Car = require('../models/Car');
const Payment = require('../models/Payment');

exports.createRecord = async (req, res) => {
    const { plate_number, slot_id } = req.body;
    try {
        const slot = await ParkingSlot.findOne({ _id: slot_id, slotStatus: 'Available' });
        if (!slot) return res.status(400).json({ message: 'Slot is not available' });

        const count = await ParkingRecord.countDocuments();
        const displayId = `ID-${(count + 1).toString().padStart(2, '0')}`;

        const record = new ParkingRecord({ 
            plateNumber: plate_number, 
            slotId: slot_id,
            displayId: displayId 
        });
        await record.save();
        
        // Initial Pre-payment: 1000 RWF for VIP, 500 RWF for Standard
        const baseAmount = slot.isVIP ? 1000 : 500;
        const payCount = await Payment.countDocuments();
        const payDisplayId = `ID-${(payCount + 1).toString().padStart(2, '0')}`;
        
        const initialPayment = new Payment({ 
            recordId: record._id, 
            amountPaid: baseAmount,
            displayId: payDisplayId
        });
        await initialPayment.save();

        slot.slotStatus = 'Occupied';
        await slot.save();

        res.status(201).json({ message: `Car parked. ID: ${displayId}` });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.updateExit = async (req, res) => {
    const { record_id } = req.params;
    try {
        const record = await ParkingRecord.findById(record_id);
        if (!record) return res.status(404).json({ message: 'Record not found' });

        // Retrieve the slot to see if it is VIP
        const slot = await ParkingSlot.findById(record.slotId);
        const isVIP = slot ? slot.isVIP : false;
        const hourlyRate = isVIP ? 1000 : 500;

        const entryTime = new Date(record.entryTime);
        const exitTime = new Date();
        
        const diffMs = exitTime - entryTime;
        const diffSec = diffMs / 1000;
        
        // 180 seconds represents 1 hour. So mock hours = Math.ceil(diffSec / 180)
        const diffHrs = Math.max(1, Math.ceil(diffSec / 180));
        const durationStr = `${diffHrs} hour(s)`;

        let extraAmount = 0;
        let penaltyAlert = false;

        if (diffHrs > 1) {
            extraAmount = (diffHrs - 1) * hourlyRate;
            penaltyAlert = true;
        }

        record.exitTime = exitTime;
        record.duration = durationStr;
        record.penaltyAmount = extraAmount;
        await record.save();

        if (extraAmount > 0) {
            const payCount = await Payment.countDocuments();
            const payDisplayId = `ID-${(payCount + 1).toString().padStart(2, '0')}`;
            
            const penaltyPayment = new Payment({ 
                recordId: record._id, 
                amountPaid: extraAmount,
                displayId: payDisplayId
            });
            await penaltyPayment.save();
        }

        if (slot) {
            slot.slotStatus = 'Available';
            await slot.save();
        }

        res.json({ 
            message: penaltyAlert ? 'Exit recorded with OVERTIME FEES!' : 'Exit recorded within time.', 
            data: { 
                exit_time: exitTime, 
                duration: durationStr, 
                amount_due: extraAmount,
                penalty_alert: penaltyAlert 
            } 
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getRecords = async (req, res) => {
    try {
        const records = await ParkingRecord.find().populate('slotId').sort({ entryTime: -1 });
        
        // Manual "join" for car name since plateNumber is a string not ObjectId
        const recordsWithDetails = await Promise.all(records.map(async (r) => {
            const car = await Car.findOne({ plateNumber: r.plateNumber });
            return {
                record_id: r._id,
                display_id: r.displayId || `ID-${r._id.toString().slice(-2).toUpperCase()}`,
                plate_number: r.plateNumber,
                driver_name: car ? car.driverName : 'Unknown',
                slot_id: r.slotId?._id,
                slot_number: r.slotId?.slotNumber,
                is_vip: r.slotId?.isVIP || false,
                entry_time: r.entryTime,
                exit_time: r.exitTime,
                duration: r.duration
            };
        }));

        res.json(recordsWithDetails);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.updateRecord = async (req, res) => {
    try {
        const record = await ParkingRecord.findByIdAndUpdate(req.params.record_id, req.body, { new: true });
        if (!record) return res.status(404).json({ message: 'Record not found' });
        res.json({ message: 'Record updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.deleteRecord = async (req, res) => {
    try {
        await ParkingRecord.findByIdAndDelete(req.params.record_id);
        res.json({ message: 'Record deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
