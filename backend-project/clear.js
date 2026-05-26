const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');
const Car = require('./src/models/Car');
const ParkingSlot = require('./src/models/ParkingSlot');
const ParkingRecord = require('./src/models/ParkingRecord');
const Payment = require('./src/models/Payment');
const bcrypt = require('bcryptjs');

dotenv.config();

const clearData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for TOTAL PURGE...');

    await User.deleteMany({});
    await Car.deleteMany({});
    await ParkingSlot.deleteMany({});
    await ParkingRecord.deleteMany({});
    await Payment.deleteMany({});
    
    // Always recreate the admin so you can log back in
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await new User({ 
        username: 'admin', 
        email: 'admin@pssms.com', 
        password: hashedPassword 
    }).save();

    console.log('DATABASE PURGED. All slots, cars, and records are gone.');
    console.log('Admin account recreated: admin / admin123');
    process.exit();
  } catch (err) {
    console.error('Purge failed:', err);
    process.exit(1);
  }
};

clearData();
