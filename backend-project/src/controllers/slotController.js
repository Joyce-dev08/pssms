const ParkingSlot = require('../models/ParkingSlot');

exports.addSlot = async (req, res) => {
    const { slot_number, is_vip } = req.body;
    try {
        const existing = await ParkingSlot.findOne({ slotNumber: slot_number });
        if (existing) return res.status(400).json({ message: 'Slot already exists' });

        const slot = new ParkingSlot({ slotNumber: slot_number, isVIP: is_vip || false });
        await slot.save();
        res.status(201).json({ message: 'Slot added successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getSlots = async (req, res) => {
    try {
        const slots = await ParkingSlot.find();
        res.json(slots.map(s => ({
            slot_id: s._id,
            slot_number: s.slotNumber,
            slot_status: s.slotStatus,
            is_vip: s.isVIP
        })));
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.updateSlot = async (req, res) => {
    try {
        const slot = await ParkingSlot.findByIdAndUpdate(req.params.slot_id, req.body, { new: true });
        if (!slot) return res.status(404).json({ message: 'Slot not found' });
        res.json({ message: 'Slot updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.deleteSlot = async (req, res) => {
    try {
        const slot = await ParkingSlot.findByIdAndDelete(req.params.slot_id);
        if (!slot) return res.status(404).json({ message: 'Slot not found' });
        res.json({ message: 'Slot deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
