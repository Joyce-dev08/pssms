CREATE DATABASE IF NOT EXISTS PSSMS;
USE PSSMS;

-- User Table
CREATE TABLE IF NOT EXISTS User (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Car Table
CREATE TABLE IF NOT EXISTS Car (
    plate_number VARCHAR(20) PRIMARY KEY,
    driver_name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(15) NOT NULL
);

-- ParkingSlot Table
CREATE TABLE IF NOT EXISTS ParkingSlot (
    slot_id INT AUTO_INCREMENT PRIMARY KEY,
    slot_number VARCHAR(10) NOT NULL UNIQUE,
    slot_status ENUM('Available', 'Occupied') DEFAULT 'Available'
);

-- ParkingRecord Table
CREATE TABLE IF NOT EXISTS ParkingRecord (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    plate_number VARCHAR(20),
    slot_id INT,
    entry_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    exit_time DATETIME NULL,
    duration VARCHAR(50) NULL,
    FOREIGN KEY (plate_number) REFERENCES Car(plate_number) ON DELETE CASCADE,
    FOREIGN KEY (slot_id) REFERENCES ParkingSlot(slot_id) ON DELETE CASCADE
);

-- Payment Table
CREATE TABLE IF NOT EXISTS Payment (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    record_id INT,
    amount_paid DECIMAL(10, 2) NOT NULL,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (record_id) REFERENCES ParkingRecord(record_id) ON DELETE CASCADE
);

-- Insert some default slots if needed
INSERT IGNORE INTO ParkingSlot (slot_number, slot_status) VALUES 
('S01', 'Available'),
('S02', 'Available'),
('S03', 'Available'),
('S04', 'Available'),
('S05', 'Available');
