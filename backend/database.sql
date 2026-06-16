-- Create database
CREATE DATABASE IF NOT EXISTS tabungan_bersama;
USE tabungan_bersama;

-- Disable foreign key check untuk menghindari constraint error
SET FOREIGN_KEY_CHECKS=0;

-- Goals table (HARUS dibuat duluan karena transactions mereferensi ini)
CREATE TABLE IF NOT EXISTS goals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  targetAmount DECIMAL(15, 2) NOT NULL,
  currentAmount DECIMAL(15, 2) DEFAULT 0,
  targetDate DATE NOT NULL,
  assignedMember VARCHAR(100),
  createdDate DATE NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Members table
CREATE TABLE IF NOT EXISTS members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  balance DECIMAL(15, 2) DEFAULT 0,
  joinDate DATE NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  member VARCHAR(100) NOT NULL,
  type ENUM('setoran', 'penarikan') NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  selectedGoal INT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (selectedGoal) REFERENCES goals(id) ON DELETE SET NULL
);

-- Enable foreign key check kembali
SET FOREIGN_KEY_CHECKS=1;

-- Create indexes for faster queries
CREATE INDEX idx_member_name ON members(name);
CREATE INDEX idx_transaction_date ON transactions(date);
CREATE INDEX idx_goal_date ON goals(targetDate);
