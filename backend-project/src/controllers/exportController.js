const { Parser } = require('json2csv');
const Payment = require('../models/Payment');
const ParkingRecord = require('../models/ParkingRecord');

// Export all payments as CSV
exports.exportPaymentsCSV = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('recordId')
      .lean();
    const fields = ['_id', 'displayId', 'recordId._id', 'recordId.displayId', 'amountPaid', 'paymentDate'];
    const json2csvParser = new Parser({ fields });
    const csv = json2csvParser.parse(payments);
    res.header('Content-Type', 'text/csv');
    res.attachment('payments.csv');
    return res.send(csv);
  } catch (err) {
    console.error('CSV export error:', err);
    res.status(500).json({ message: 'Failed to export CSV' });
  }
};

// Manager exit process: mark record as exited, calculate total and return bill data
exports.exitAndGenerateBill = async (req, res) => {
  try {
    const { record_id } = req.params;
    const record = await ParkingRecord.findById(record_id).populate('carId');
    if (!record) return res.status(404).json({ message: 'Record not found' });
    
    // Assume exit means setting exitTime to now and calculating duration
    record.exitTime = new Date();
    const entry = new Date(record.entryTime);
    const durationMs = record.exitTime - entry;
    const durationHours = Math.ceil(durationMs / (1000 * 60 * 60)) || 1;
    record.duration = `${durationHours} hour(s)`;
    await record.save();
    
    // total amount due = 1000 RWF per hour (example logic)
    const costPerHour = 1000;
    const totalDue = costPerHour * durationHours;
    
    // Find payments already made
    const payments = await Payment.find({ recordId: record._id });
    const totalPaid = payments.reduce((sum, p) => sum + p.amountPaid, 0);
    const balance = totalDue - totalPaid;
    
    return res.json({
      record_id: record._id,
      plateNumber: record.carId?.plateNumber,
      entryTime: record.entryTime,
      exitTime: record.exitTime,
      durationHours,
      totalDue,
      totalPaid,
      balance,
    });
  } catch (err) {
    console.error('Exit bill error:', err);
    res.status(500).json({ message: 'Failed to generate bill' });
  }
};
