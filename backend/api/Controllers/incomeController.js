import Income from '../Models/incomeModel.js';
import mongoose from 'mongoose';

// Regular expression for 10-digit phone numbers
const phoneRegex = /^\d{10}$/;

// Get all income entries
export const getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(incomes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get a single income entry by ID
export const getIncomeById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Income not found' });
    }

    const income = await Income.findOne({ _id: req.params.id, userId: req.user._id });
    if (!income) return res.status(404).json({ message: 'Income not found' });
    res.json(income);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new income entry
export const createIncome = async (req, res) => {
  try {
    const { incomeSource, description, incomeCategory, incomeType, amount, date, phone } = req.body;

    // Validate required fields
    if (!incomeSource || !description || !incomeCategory || !incomeType || amount === undefined || !phone) {
      return res.status(400).json({ message: 'All fields including phone number are required' });
    }

    // Validate amount
    if (typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    // Validate phone number
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ message: 'Phone number must be exactly 10 digits and contain only numbers' });
    }

    const newIncome = new Income({
      incomeSource,
      description,
      incomeCategory,
      incomeType,
      amount,
      date,
      phone,
      userId: req.user._id
    });

    const savedIncome = await newIncome.save();
    res.status(201).json(savedIncome);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update an existing income entry
export const updateIncome = async (req, res) => {
  try {
    const { incomeSource, description, incomeCategory, incomeType, amount, phone } = req.body;

    // Validate required fields
    if (!incomeSource || !incomeCategory || !incomeType || amount === undefined || !phone) {
      return res.status(400).json({ message: 'Income Source, Income Category, Income Type, Amount, and phone number are required' });
    }

    // Validate amount
    if (typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    // Validate phone number
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ message: 'Phone number must be exactly 10 digits and contain only numbers' });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Income not found' });
    }

    const updatedIncome = await Income.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { incomeSource, description, incomeCategory, incomeType, amount, phone },
      { new: true, runValidators: true }
    );

    if (!updatedIncome) return res.status(404).json({ message: 'Income not found' });
    res.json(updatedIncome);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete an income entry
export const deleteIncome = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Income not found' });
    }

    const deletedIncome = await Income.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    if (!deletedIncome) return res.status(404).json({ message: 'Income not found' });
    res.json({ message: 'Income deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
