const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');
const Car = require('./src/models/Car');
const ParkingSlot = require('./src/models/ParkingSlot');
const ParkingRecord = require('./src/models/ParkingRecord');
const Payment = require('./src/models/Payment');
const bcrypt = require('bcryptjs');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for FRESH RESET...');

    // RESET SYSTEM: Clear all data
    await User.deleteMany({});
    await Car.deleteMany({});
    await ParkingSlot.deleteMany({});
    await ParkingRecord.deleteMany({});
    await Payment.deleteMany({});
    console.log('Database cleared. System reset to scratch.');

    // Seed Admin User
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await new User({ username: 'admin', email: 'admin@pssms.com', password: hashedPassword }).save();
    console.log('Admin user seeded (admin / admin123).');

    // Seed 100 Slots (80 Standard, 20 VIP)
    const slots = [];
    // Standard Slots (Sections A, B, C, D)
    for (let i = 1; i <= 20; i++) slots.push({ slotNumber: `A-${i < 10 ? '0' + i : i}`, slotStatus: 'Available', isVIP: false });
    for (let i = 1; i <= 20; i++) slots.push({ slotNumber: `B-${i < 10 ? '0' + i : i}`, slotStatus: 'Available', isVIP: false });
    for (let i = 1; i <= 20; i++) slots.push({ slotNumber: `C-${i < 10 ? '0' + i : i}`, slotStatus: 'Available', isVIP: false });
    for (let i = 1; i <= 20; i++) slots.push({ slotNumber: `D-${i < 10 ? '0' + i : i}`, slotStatus: 'Available', isVIP: false });
    // VIP Slots (Section V)
    for (let i = 1; i <= 20; i++) slots.push({ slotNumber: `V-${i < 10 ? '0' + i : i}`, slotStatus: 'Available', isVIP: true });
    
    const createdSlots = await ParkingSlot.insertMany(slots);
    console.log('100 Parking slots seeded successfully (20 VIP).');

    // Seed 15 Cars (Valid names and phone numbers)
    const cars = [
      { plateNumber: 'RAE 100 A', driverName: 'Ineza Divine', phoneNumber: '0788123456' },
      { plateNumber: 'RAC 550 C', driverName: 'John Kagabo', phoneNumber: '0785000111' },
      { plateNumber: 'RAB 222 B', driverName: 'Musa Kamara', phoneNumber: '0791000222' },
      { plateNumber: 'RAD 999 Z', driverName: 'Sarah Keza', phoneNumber: '0723444555' },
      { plateNumber: 'RAA 111 X', driverName: 'David Mugisha', phoneNumber: '0738555666' },
      { plateNumber: 'RAF 444 Y', driverName: 'Alice Umutoni', phoneNumber: '0788999000' }
    ];
    const createdCars = await Car.insertMany(cars);
    console.log('20 Cars seeded with Rwandan validation.');

    // Seed Active Parking Records so Payments Page has active vehicles to select
    const activeRecords = [];
    for (let i = 0; i < 3; i++) {
        activeRecords.push({
            plateNumber: createdCars[i].plateNumber,
            slotId: createdSlots[i]._id,
            entryTime: new Date(Date.now() - (i + 1) * 3600000), // Parked 1, 2, 3 hours ago
            displayId: `REC-${1000 + i}`
        });
        await ParkingSlot.findByIdAndUpdate(createdSlots[i]._id, { slotStatus: 'Occupied' });
    }
    await ParkingRecord.insertMany(activeRecords);
    console.log('3 Active Parking Records seeded for Payments.');

    console.log('RESET COMPLETE! System is fresh and ready for testing.');
    process.exit();
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedData();
