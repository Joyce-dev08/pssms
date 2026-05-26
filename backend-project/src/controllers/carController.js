const Car = require('../models/Car');

exports.addCar = async (req, res) => {
    const { plate_number, driver_name, phone_number } = req.body;
    
    // Validations
    if (!driver_name || !/^[a-zA-Z\s]{3,}$/.test(driver_name.trim())) {
        return res.status(400).json({ message: 'Driver name must contain only meaningful letters and be at least 3 characters long' });
    }
    if (!phone_number || !/^(078|079|072|073)[0-9]{7}$/.test(phone_number.trim())) {
        return res.status(400).json({ message: 'Phone number must start with 078, 079, 072, or 073 and be exactly 10 digits long' });
    }

    try {
        const existing = await Car.findOne({ plateNumber: plate_number });
        if (existing) return res.status(400).json({ message: 'Car already registered' });

        const car = new Car({ plateNumber: plate_number, driverName: driver_name.trim(), phoneNumber: phone_number.trim() });
        await car.save();
        res.status(201).json({ message: 'Car registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getCars = async (req, res) => {
    try {
        const cars = await Car.find();
        res.json(cars.map(c => ({
            plate_number: c.plateNumber,
            driver_name: c.driverName,
            phone_number: c.phoneNumber
        })));
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });i
    }
};

exports.updateCar = async (req, res) => {
    const { plate_number } = req.params;
    const { driver_name, phone_number } = req.body;

    // Validations
    if (!driver_name || !/^[a-zA-Z\s]{3,}$/.test(driver_name.trim())) {
        return res.status(400).json({ message: 'Driver name must contain only meaningful letters and be at least 3 characters long' });
    }
    if (!phone_number || !/^(078|079|072|073)[0-9]{7}$/.test(phone_number.trim())) {
        return res.status(400).json({ message: 'Phone number must start with 078, 079, 072, or 073 and be exactly 10 digits long' });
    }

    try {
        const car = await Car.findOneAndUpdate(
            { plateNumber: plate_number },
            { driverName: driver_name.trim(), phoneNumber: phone_number.trim() },
            { new: true }
        );
        if (!car) return res.status(404).json({ message: 'Car not found' });
        res.json({ message: 'Car updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.deleteCar = async (req, res) => {
    try {
        const car = await Car.findOneAndDelete({ plateNumber: req.params.plate_number });
        if (!car) return res.status(404).json({ message: 'Car not found' });
        res.json({ message: 'Car deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
